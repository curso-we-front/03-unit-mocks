# 03 — Mocks: jest.fn(), spyOn y Módulos

## Objetivo

Entender cuándo y por qué mockear dependencias, y dominar las tres herramientas de mocking de Jest.

## ¿Por qué mockeamos?

Un test unitario prueba una unidad de código **en aislamiento**. Cuando esa unidad depende de algo externo (una API, la base de datos, el reloj del sistema, un módulo de terceros), necesitamos sustituirlo por algo controlable.

```
Sin mock:  función → base de datos real  ← lento, frágil, necesita setup
Con mock:  función → mock de BD          ← rápido, predecible, sin setup
```

**Regla de oro**: solo mockea lo que no puedes controlar o lo que hace el test lento o impredecible.

## Las tres herramientas

### 1. `jest.fn()` — crea una función falsa
```js
const mockCallback = jest.fn()
mockCallback('hola')
expect(mockCallback).toHaveBeenCalledWith('hola')
expect(mockCallback).toHaveBeenCalledTimes(1)
```

### 2. `jest.spyOn()` — espía un método real sin reemplazarlo
```js
const spy = jest.spyOn(console, 'log')
console.log('hola')
expect(spy).toHaveBeenCalled()
spy.mockRestore() // restaura el original
```

### 3. `jest.mock()` — reemplaza un módulo entero
```js
jest.mock('../src/emailService')
// Ahora todas las funciones de emailService son jest.fn()
```

## Tareas

### Tarea 1 — jest.fn() básico (`tests/jestFn.test.js`)
```js
// Tienes esta función en src/articleService.js:
function processArticles(articles, onEach) {
  return articles.map(article => {
    onEach(article)
    return { ...article, processed: true }
  })
}
```
Escribe tests que verifiquen:
- El callback se llama una vez por artículo
- El callback recibe el artículo correcto
- El resultado tiene el campo `processed: true`
- Si el array está vacío, el callback no se llama nunca

### Tarea 2 — Valores de retorno mockeados (`tests/mockReturnValues.test.js`)
```js
const mockFetch = jest.fn()
mockFetch.mockReturnValue({ status: 200, data: [] })  // siempre devuelve esto
mockFetch.mockReturnValueOnce({ status: 500 })         // solo la primera vez
mockFetch.mockResolvedValue({ data: [] })              // para async (promesa)
```

### Tarea 3 — jest.spyOn (`tests/spyOn.test.js`)
Espía `Date.now()` para testear una función que genera timestamps.  
Espía `Math.random()` para testear una función que genera IDs aleatorios.  
Restaura siempre los spies con `afterEach`.

### Tarea 4 — Mockear módulos (`tests/modulesMock.test.js`)
Dado `src/notificationService.js` que importa `src/emailService.js`:
- Mockea el módulo `emailService` entero
- Verifica que se llama con los argumentos correctos
- Simula que el email falla y verifica que `notificationService` lo maneja

## Estructura esperada

```
03-unit-mocks/
├── src/
│   ├── articleService.js
│   ├── emailService.js
│   └── notificationService.js
├── tests/
│   ├── jestFn.test.js
│   ├── mockReturnValues.test.js
│   ├── spyOn.test.js
│   └── modulesMock.test.js
└── package.json
```

## Criterios de evaluación

- [ ] Los mocks se limpian entre tests (`jest.clearAllMocks()` o `beforeEach`)
- [ ] Los spies se restauran con `mockRestore()` en `afterEach`
- [ ] Los tests verifican **comportamiento** (fue llamado, con qué args) no implementación interna
- [ ] El mock del email simula tanto éxito como fallo
