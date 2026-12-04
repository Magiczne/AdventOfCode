import { readFileSync } from 'node:fs'

import { runExamples, runSolution } from '@magiczne/advent-of-code-ts-core/aoc'

const shortestPattern = (string: string): string => {
  for (let patternLength = 1; patternLength <= string.length; patternLength++) {
    const pattern = Array.from({ length: patternLength }).fill('?')

    const matchesPattern = [...string].every((char, index) => {
      if (char === '?') {
        return true
      }

      if (pattern[index % patternLength] !== '?' && pattern[index % patternLength] !== char) {
        return false
      }

      pattern[index % patternLength] = char

      return true
    })

    if (matchesPattern) {
      return pattern.join('')
    }
  }

  return ''
}

const part1 = (barcodes: ReadonlyArray<string>): number => {
  return barcodes.reduce((acc, barcode) => {
    return acc + shortestPattern(barcode).length
  }, 0)
}

const part2 = (barcodes: ReadonlyArray<string>): number => {
  return shortestPattern(barcodes.join('')).length
}

const reader = (file: string): ReadonlyArray<string> => {
  return readFileSync(file, 'utf-8')
    .trim()
    .split('\n')
    .map(line => {
      return line.trim()
    })
}

await runExamples(2026, '04', reader, part1, part2)
await runSolution(2026, '04', reader, part1, part2)