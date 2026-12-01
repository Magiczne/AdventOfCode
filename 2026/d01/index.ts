import { readFileSync } from 'node:fs'

import { runExamples, runSolution } from '@magiczne/advent-of-code-ts-core/aoc'
import { counting } from 'radashi'

const part1 = (data: ReadonlyArray<string>): number => {
  return Object.entries(counting(data, item => item))
    .toSorted((lhs, rhs) => {
      return rhs[1] - lhs[1]
    })
    .slice(0, 3)
    .map(item => Number.parseInt(item[0]))
    .reduce((acc, value) => {
      return acc * value
    }, 1)
}

const part2 = (data: ReadonlyArray<number>): number => {
  return Object.entries(counting(data, item => item))
    .toSorted((lhs, rhs) => {
      return lhs[1] - rhs[1]
    })
    .slice(0, 3)
    .map(item => Number.parseInt(item[0]))
    .reduce((acc, value) => {
      return acc * value
    }, 1)
}

const reader = (file: string): ReadonlyArray<string> => {
  return readFileSync(file, 'utf-8')
    .trim()
    .split('\n')
    .map(line => line.trim())
}

await runExamples(2026, '01', reader, part1, part2)
await runSolution(2026, '01', reader, part1, part2)