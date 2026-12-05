import { readFileSync } from 'node:fs'

import { runExamples, runSolution } from '@magiczne/advent-of-code-ts-core/aoc'
import { combinations } from '@magiczne/advent-of-code-ts-core/combinatorics'

type Button =
  | { type: 'append'; value: number }
  | { type: 'multiply'; value: number }
  | { type: 'divide'; value: number }
  | { type: 'replace'; from: string; to: string }
  | { type: 'backspace' }
  | { type: 'octal' }

const pressButton = (button: Button, result: number): number => {
  switch (button.type) {
    case 'append':
      if (result === 0) {
        return button.value
      }

      return Number.parseInt(`${result}${button.value}`, 10)

    case 'multiply':
      return result * button.value

    case 'divide':
      return Math.floor(result / button.value)

    case 'replace':
      return Number.parseInt(result.toString().replaceAll(button.from, button.to))

    case 'backspace':
      if (result < 10) {
        return 0
      }

      return Number.parseInt(result.toString().slice(0, -1))

    case 'octal':
      return Number.parseInt(result.toString(8))
  }
}

const part1 = (buttons: ReadonlyArray<Button>): number => {
  // We can filter out everything that does not modify the starting value of 0 on the microvave
  const extractValidNotZero = (combination: ReadonlyArray<Button>) => {
    if (combination[0].type === 'append') {
      if (combination.length === 1) {
        return true
      }

      if (combination.length === 2) {
        return combination[1].type === 'backspace'
      }

      return true
    }

    if (combination[0].type === 'replace' && combination[0].from === '0') {
      return true
    }

    return false
  }

  const validCombinations = [
    ...combinations(buttons, 1).filter(extractValidNotZero),
    ...combinations(buttons, 2).filter(extractValidNotZero),
    ...combinations(buttons, 3).filter(extractValidNotZero),
  ]

  const results = validCombinations.map(combination => {
    let result = 0

    for (const button of combination) {
      result = pressButton(button, result)
    }

    return result
  })

  return [...new Set([...results])].reduce((acc, result) => {
    return acc + result
  })
}

const part2 = (buttons: ReadonlyArray<Button>): number => {
  const results = new Set<number>()
  const queue: Array<{ button: Button; result: number }> = buttons.map(button => {
    return {
      button,
      result: 0,
    }
  })

  let item
  while ((item = queue.pop())) {
    let result = pressButton(item.button, item.result)

    // More than 4 characters on microwave screen
    // abort the missions!
    if (result >= 10000) {
      continue
    }

    if (!results.has(result)) {
      results.add(result)
      queue.push(
        ...buttons.map(button => {
          return {
            button,
            result,
          }
        }),
      )
    }
  }

  return [...new Set([...results])].reduce((acc, result) => {
    return acc + result
  })
}

const reader = (file: string): ReadonlyArray<Button> => {
  return readFileSync(file, 'utf-8')
    .trim()
    .split('\n')
    .flatMap(line => {
      return line
        .trim()
        .split(' ')
        .map((button: string): Button => {
          const buttonContents = button.slice(1, button.length - 1)

          if (buttonContents.startsWith('*')) {
            return {
              type: 'multiply',
              value: Number.parseInt(buttonContents.slice(1), 10),
            }
          }

          if (buttonContents.startsWith('/')) {
            return {
              type: 'divide',
              value: Number.parseInt(buttonContents.slice(1), 10),
            }
          }

          if (buttonContents === 'bksp') {
            return {
              type: 'backspace',
            }
          }

          if (buttonContents === 'oct') {
            return {
              type: 'octal',
            }
          }

          if (buttonContents.includes('->')) {
            const [from, to] = buttonContents.split('->')

            return {
              type: 'replace',
              from,
              to,
            }
          }

          return {
            type: 'append',
            value: Number.parseInt(buttonContents, 10),
          }
        })
    })
}

await runExamples(2026, '05', reader, part1, part2)
await runSolution(2026, '05', reader, part1, part2)