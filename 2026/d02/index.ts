import { readFileSync } from 'node:fs'

import { runExamples, runSolution } from '@magiczne/advent-of-code-ts-core/aoc'
import { cycle } from '@magiczne/advent-of-code-ts-core/array'

type Instruction = 'r' | 'o' | 'y' | 'g' | 'b' | 'v'

const waypoints: ReadonlyArray<Instruction> = ['r', 'o', 'y', 'g', 'b', 'v']

const part1 = (instructions: Array<Instruction>): number => {
  let distance = 0
  let instruction = instructions.shift()

  for (const waypoint of cycle(waypoints)) {
    if (instruction === waypoint && distance !== 0) {
      instruction = instructions.shift()
    }

    if (instruction === undefined) {
      break
    }

    distance += 1
  }

  return distance
}

const part2 = (instructions: Array<Instruction>): number => {
  const largestInstructionValue = Math.max(...instructions.map(instruction => waypoints.indexOf(instruction)))

  return waypoints.length * instructions.length - largestInstructionValue
}

const reader = (file: string): Array<Instruction> => {
  return readFileSync(file, 'utf-8')
    .trim()
    .split('')
    .map(i => i as Instruction)
}

await runExamples(2026, '02', reader, part1, part2)
await runSolution(2026, '02', reader, part1, part2)