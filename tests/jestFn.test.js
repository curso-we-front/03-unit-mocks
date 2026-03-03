const { processArticles } = require('../src/articleService')

const mockArticles = [
  { id: 1, title: 'Node.js' },
  { id: 2, title: 'React' },
  { id: 3, title: 'Testing' },
]

describe('processArticles con jest.fn()', () => {
  // Limpia los mocks antes de cada test
  beforeEach(() => jest.clearAllMocks())

  test('llama al callback una vez por artículo', () => {
    const onEach = jest.fn()
    processArticles(mockArticles, onEach)
    expect(onEach).toHaveBeenCalledTimes(3)
  })

  test('llama al callback con el artículo correcto', () => {
    const onEach = jest.fn()
    processArticles(mockArticles, onEach)
    expect(onEach).toHaveBeenCalledWith({ id: 1, title: 'Node.js' })
    expect(onEach).toHaveBeenCalledWith({ id: 2, title: 'React' })
  })

  test('el resultado incluye processed: true en cada artículo', () => {
    const onEach = jest.fn()
    const result = processArticles(mockArticles, onEach)
    expect(result.every(a => a.processed === true)).toBe(true)
  })

  test('con array vacío, el callback no se llama nunca', () => {
    const onEach = jest.fn()
    processArticles([], onEach)
    expect(onEach).not.toHaveBeenCalled()
  })

  test('puedo inspeccionar las llamadas individuales', () => {
    const onEach = jest.fn()
    processArticles(mockArticles, onEach)

    // mock.calls es un array de arrays: [[arg1, arg2], [arg1, arg2], ...]
    expect(onEach.mock.calls[0][0]).toEqual({ id: 1, title: 'Node.js' })
    expect(onEach.mock.calls[2][0]).toEqual({ id: 3, title: 'Testing' })
  })
})
