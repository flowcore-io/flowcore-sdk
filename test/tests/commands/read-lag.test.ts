import { expect, test } from "bun:test"
import { Value } from "@sinclair/typebox/value"
import {
  type PathwayConfig,
  PathwayConfigSchema,
  PumpConfigSchema,
  ReadLagMsSchema,
} from "../../../src/contracts/data-pathways.ts"
import { DataPathwayCreateCommand, DataPathwayFetchCommand, FlowcoreClient } from "../../../src/mod.ts"
import { FetchMocker } from "../../fixtures/fetch.fixture.ts"

test("source lag validates equally in user and rendered pump config", () => {
  for (const readLagMs of [undefined, 0, "auto", 1, 3_600_000, -1, 0.5, 3_600_001, null, "1000", Infinity, NaN]) {
    const valid =
      readLagMs === undefined ||
      readLagMs === "auto" ||
      (typeof readLagMs === "number" && Number.isSafeInteger(readLagMs) && readLagMs >= 0 && readLagMs <= 3_600_000)
    const config = {
      sources: [
        {
          id: "308a21a1-86da-4c81-ad7d-98571aa180c9",
          flowType: "orders",
          eventTypes: ["created"],
          endpoints: [{ url: "https://example.com", authHeaders: { "X-Secret": "fixture" } }],
          readLagMs,
        },
      ],
    }
    expect(Value.Check(PathwayConfigSchema, config)).toBe(valid)
    expect(Value.Check(PumpConfigSchema, { ...config, dataSource: { tenant: "t", dataCore: "dc" } })).toBe(valid)
    if (readLagMs !== undefined) expect(Value.Check(ReadLagMsSchema, readLagMs)).toBe(valid)
  }
})

test("create, fetch and update retain two same-flow sources, explicit zero, and unrelated config", async () => {
  const mocker = new FetchMocker()
  const client = new FlowcoreClient({ getBearerToken: () => "BEARER_TOKEN" })
  const base = mocker.mock("https://data-pathways.api.flowcore.io")
  const id = "4280126d-d48e-4bb7-b273-438a5423ea21"
  const sources: PathwayConfig["sources"] = [
    {
      id: "308a21a1-86da-4c81-ad7d-98571aa180c9",
      flowType: "orders",
      eventTypes: ["created"],
      endpoints: [{ url: "https://example.com", authHeaders: { "X-Secret": "fixture" } }],
      readLagMs: "auto",
      batchSize: 500,
    },
    {
      id: "e079d68d-548e-412d-9ffd-7dc206a56f84",
      flowType: "orders",
      eventTypes: ["updated"],
      endpoints: [{ url: "https://example.com/other" }],
      readLagMs: 2500,
      maxInFlight: 2,
    },
  ]
  try {
    for (const lag of ["auto", { mode: "auto", maxMs: 2000 }, 1000, 0] as const) {
      const config: PathwayConfig = { sources: [{ ...sources[0], readLagMs: lag }, sources[1]] }
      const body = { tenant: "t", dataCore: "dc", sizeClass: "small" as const, config }
      base.put(`/api/v1/pathways/${id}`).matchBody(body).respondWith(200, { pathwayId: id, status: "updated" })
      await client.execute(new DataPathwayCreateCommand({ id, ...body }))
      const response = {
        ...body,
        id,
        enabled: true,
        priority: 0,
        version: 1,
        labels: {},
        createdAt: "2026-12-15T00:00:00Z",
        updatedAt: "2026-12-15T00:00:00Z",
      }
      base.get(`/api/v1/pathways/${id}`).respondWith(200, response)
      const fetched = await client.execute(new DataPathwayFetchCommand({ id }))
      expect(fetched.config).toEqual(config)
    }
    mocker.assert()
  } finally {
    mocker.restore()
  }
})

test("explicit auto maximum requires exactly mode and bounded whole maxMs", () => {
  for (const maxMs of [1, 1000, 3_600_000]) expect(Value.Check(ReadLagMsSchema, { mode: "auto", maxMs })).toBe(true)
  for (const value of [
    { mode: "auto" },
    { maxMs: 1 },
    { mode: "live", maxMs: 1 },
    { mode: "auto", maxMs: 0 },
    { mode: "auto", maxMs: 0.5 },
    { mode: "auto", maxMs: 3_600_001 },
    { mode: "auto", maxMs: 1, extra: true },
  ])
    expect(Value.Check(ReadLagMsSchema, value)).toBe(false)
})
