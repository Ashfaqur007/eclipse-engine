const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { resolve } = require("node:path");
const { test } = require("node:test");
const { runInNewContext } = require("node:vm");

const page = readFileSync(resolve(__dirname, "../index.html"), "utf8");
const modelScript = page.match(/<script id="eclipse-model">([\s\S]+?)<\/script>/);
assert.ok(modelScript, "The standalone page contains the eclipse model");
const model = runInNewContext(modelScript[1] + `
  ({ presets, moonPosition, moonGeometry, observerSite, solarObservation,
     fractionCovered, contactWindow, groundTrack, bodyCoordinates, worldCoordinates })
`);

function observe(preset, hour) {
  return model.solarObservation(model.moonPosition(preset, hour), model.observerSite(preset), hour);
}

test("disjoint or tangent solar discs have zero overlap", () => {
  assert.equal(model.fractionCovered(1, 1, 2), 0);
  assert.equal(model.fractionCovered(1, 0.5, 6), 0);
});

test("concentric discs use the smaller disc's area", () => {
  assert.equal(model.fractionCovered(1, 0.5, 0), 0.25);
  assert.equal(model.fractionCovered(1, 2, 0), 1);
});

test("the total preset reaches totality at peak", () => {
  const preset = model.presets.total;
  assert.equal(observe(preset, 0).phase, "Totality");
  assert.equal(observe(preset, 0).coverage, 1);
  assert.equal(model.moonGeometry(preset, 0).central, "Umbra");
});

test("the annular preset leaves the outer solar ring visible at peak", () => {
  const preset = model.presets.annular;
  const peak = observe(preset, 0);
  assert.equal(peak.phase, "Annularity");
  assert.ok(peak.coverage > 0.84 && peak.coverage < 0.95);
  assert.equal(model.moonGeometry(preset, 0).central, "Antumbra");
});

test("the near miss has no contact window or ground track", () => {
  const preset = model.presets.miss;
  assert.equal(model.groundTrack(preset).length, 0);
  assert.equal(model.contactWindow(preset, model.observerSite(preset), sample => sample.coverage > 0), null);
  for (const hour of [-3, -1, 0, 1, 3]) {
    assert.equal(observe(preset, hour).coverage, 0);
    assert.equal(model.moonGeometry(preset, hour).surface, null);
  }
});

test("totality starts after first contact and ends before last contact", () => {
  const preset = model.presets.total;
  const site = model.observerSite(preset);
  const [first, last] = model.contactWindow(preset, site, sample => sample.coverage > 0);
  const [start, end] = model.contactWindow(preset, site, sample => sample.phase === "Totality");
  assert.ok(first < start && start < 0 && end > 0 && end < last);
  assert.equal(observe(preset, -3).coverage, 0);
  assert.equal(observe(preset, 3).coverage, 0);
});

test("ground coordinates round-trip on a rotating Earth", () => {
  const normalizedPoint = [0.36, 0.48, 0.8];
  for (const hour of [-3, 0, 2.5]) {
    const site = model.bodyCoordinates(normalizedPoint, hour);
    const result = model.worldCoordinates(site, hour);
    assert.ok(normalizedPoint.every((coordinate, index) => Math.abs(coordinate - result[index]) < 1e-12));
  }
});
