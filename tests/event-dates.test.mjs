import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { test } from "node:test";

const source = readFileSync(new URL("../src/routes/events.tsx", import.meta.url), "utf8");
const schedules = [...source.matchAll(/date: "([^"]+)", time: "([^"]+)",\s+title: "((?:\\.|[^"\\])*)"/g)]
  .map((match) => ({ date: match[1], time: match[2], title: JSON.parse(`"${match[3]}"`) }));

test("Cacao circle is January 13 at the unchanged 6:30 PM time", () => {
  const event = schedules.find((item) => item.title === "Cacao + Heart Circle");
  assert.equal(event?.date, "Wednesday, January 13");
  assert.equal(event?.time, "6:30 PM");
  assert.equal(new Date("2027-01-13T12:00:00Z").getUTCDay(), 3);
});

test("Virtual breathwork is January 6 at the unchanged 6:30 PM time", () => {
  const event = schedules.find((item) => item.title === 'Virtual "Open Your Heart" Breathwork Journey');
  assert.equal(event?.date, "Wednesday, January 6");
  assert.equal(event?.time, "6:30 PM");
  assert.equal(new Date("2027-01-06T12:00:00Z").getUTCDay(), 3);
});