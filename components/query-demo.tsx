"use client"

import { useEffect, useState } from "react"
import { MongoEngine } from "@/lib/mongo-engine"

const engine = new MongoEngine()

const samples = [
  {
    label: "Find",
    code: "db.users.find(\n  { role: 'admin', age: { $lt: 30 } },\n  { name: 1, age: 1 }\n).limit(3)",
  },
  {
    label: "Group",
    code: "db.users.aggregate([\n  { $group: { _id: '$role', people: { $sum: 1 } } },\n  { $sort: { people: -1 } }\n])",
  },
  {
    label: "Unwind",
    code: "db.users.aggregate([\n  { $unwind: '$tags' },\n  { $group: { _id: '$tags', used: { $sum: 1 } } },\n  { $sort: { used: -1 } },\n  { $limit: 4 }\n])",
  },
]

function show(result: unknown): string {
  const list = Array.isArray(result) ? result : [result]
  const rows = list.slice(0, 6).map((row) => JSON.stringify(row)).join("\n")
  return list.length > 6 ? `${rows}\n${list.length - 6} more` : rows || "No documents match."
}

/** A small working copy of the playground: the queries run in the browser on the sample data. */
export function QueryDemo() {
  const [code, setCode] = useState(samples[1].code)
  const [output, setOutput] = useState("")
  const [failed, setFailed] = useState(false)

  async function run(source: string) {
    try {
      setOutput(show(await engine.execute(source)))
      setFailed(false)
    } catch (error) {
      setOutput(error instanceof Error ? error.message : "The query could not run.")
      setFailed(true)
    }
  }

  // Show a real result on arrival, so the panel is never empty.
  useEffect(() => {
    engine.execute(samples[1].code).then((result) => setOutput(show(result)))
  }, [])

  return (
    <div className="overflow-hidden rounded-3xl bg-[#00342b] text-[#e6fbf2]">
      <div className="flex flex-wrap items-center gap-1 p-3" role="group" aria-label="Sample queries">
        {samples.map((sample) => (
          <button
            key={sample.label}
            type="button"
            aria-pressed={code === sample.code}
            onClick={() => {
              setCode(sample.code)
              void run(sample.code)
            }}
            className="min-h-11 rounded-full px-5 font-medium transition-colors hover:bg-[#0b4f42] aria-pressed:bg-[#0b4f42]"
          >
            {sample.label}
          </button>
        ))}
      </div>
      <label className="sr-only" htmlFor="demo-query">MongoDB query</label>
      <textarea
        id="demo-query"
        value={code}
        onChange={(event) => setCode(event.target.value)}
        spellCheck={false}
        rows={7}
        className="block w-full resize-none bg-transparent px-6 py-3 font-mono text-[0.95rem] leading-relaxed outline-offset-[-4px]"
      />
      <div className="flex items-center justify-between gap-4 bg-[#dff5ea] px-6 py-4 text-[#06342a]">
        <span className="font-semibold">Result</span>
        <button
          type="button"
          onClick={() => run(code)}
          className="min-h-11 rounded-full bg-[#00684a] px-7 font-semibold text-[#f4fffa] transition-colors hover:bg-[#00513a] active:translate-y-px"
        >
          Run query
        </button>
      </div>
      <pre aria-live="polite" className={`h-[190px] overflow-auto bg-[#dff5ea] px-6 pb-6 font-mono text-[0.9rem] leading-relaxed ${failed ? "text-[#9b1c1c]" : "text-[#06342a]"}`}>
        {output || "Running the query."}
      </pre>
    </div>
  )
}
