'use client'

import { useState } from 'react'

export default function Home() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')

  const convert = () => {
    if (!input.trim()) return

    let url = input.trim()

    url = url
      .replace('{z}', '{level}')
      .replace('{x}', '{col}')
      .replace('{y}', '{row}')

    setOutput(url)
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-3xl">
        <h1 className="text-3xl font-bold text-center mb-6">
          OpenAerialMap → ArcGIS Converter
        </h1>

        <textarea
          className="w-full border rounded-lg p-3 h-32"
          placeholder="Paste TMS URL here"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          onClick={convert}
          className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Convert
        </button>

        {output && (
          <div className="mt-8">
            <h2 className="font-bold mb-2">
              ArcGIS Tile Layer URL
            </h2>

            <textarea
              readOnly
              value={output}
              className="w-full border rounded-lg p-3 h-28 bg-gray-50"
            />

            <button
              className="mt-3 bg-green-600 text-white px-4 py-2 rounded"
              onClick={() =>
                navigator.clipboard.writeText(output)
              }
            >
              Copy URL
            </button>
          </div>
        )}
      </div>
    </main>
  )
}