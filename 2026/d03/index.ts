import { readFileSync } from 'node:fs'

import { runExamples, runSolution } from '@magiczne/advent-of-code-ts-core/aoc'
import { Box2, Vec2 } from '@magiczne/advent-of-code-ts-core/math'

type Item = '#' | '.'
type Map = ReadonlyArray<ReadonlyArray<Item>>

const part1 = (data: Map): number => {
  let squares = 0

  const height = data.length
  const width = data[0].length
  const minDimension = Math.min(height, width)

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[y][x] === '.') {
        continue
      }

      for (let offset = 1; offset < minDimension - Math.max(x, y); offset++) {
        if (
          // Top right
          data[y][x + offset] === '#' &&
          // Bottom right
          data[y + offset][x + offset] === '#' &&
          // Bottom left
          data[y + offset][x] === '#'
        ) {
          squares++
        }
      }
    }
  }

  return squares
}

const part2 = (data: Map): number => {
  const squares = new Set()

  const height = data.length
  const width = data[0].length

  const boundingBox = new Box2(new Vec2(), new Vec2({ x: width - 1, y: height - 1 }))

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[y][x] === '.') {
        continue
      }

      for (let dy = 0; dy < height; dy++) {
        for (let dx = 0; dx < width; dx++) {
          if (dy === 0 && dx === 0) {
            continue
          }

          const topLeft = new Vec2({ y, x })
          const topRight = new Vec2({ y: y + dy, x: x + dx })
          const bottomRight = new Vec2({ y: y + dy - dx, x: x + dx + dy })
          const bottomLeft = new Vec2({ y: y - dx, x: x + dy })

          if (
            !topRight.insideBox(boundingBox) ||
            !bottomRight.insideBox(boundingBox) ||
            !bottomLeft.insideBox(boundingBox)
          ) {
            continue
          }

          if (
            data[topRight.y][topRight.x] === '#' &&
            data[bottomRight.y][bottomRight.x] === '#' &&
            data[bottomLeft.y][bottomLeft.x] === '#'
          ) {
            squares.add(
              [topLeft.toString(), topRight.toString(), bottomRight.toString(), bottomLeft.toString()]
                .toSorted()
                .join(''),
            )
          }
        }
      }
    }
  }

  return squares.size
}

const reader = (file: string): Map => {
  return readFileSync(file, 'utf-8')
    .trim()
    .split('\n')
    .map(line => {
      return line.trim().split('') as ReadonlyArray<Item>
    })
}

await runExamples(2026, '03', reader, part1, part2)
await runSolution(2026, '03', reader, part1, part2)