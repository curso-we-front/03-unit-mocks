// jest.mock debe estar al principio del fichero, antes de los imports
jest.mock('../src/emailService')

const { sendEmail } = require('../src/emailService')
const { notifyArticlePublished } = require('../src/notificationService')

const mockArticle = { id: 1, title: 'Testing con Jest' }

beforeEach(() => jest.clearAllMocks())

describe('notifyArticlePublished', () => {
  test('llama a sendEmail con el asunto correcto', async () => {
    sendEmail.mockResolvedValue({ success: true, messageId: 'msg_123' })

    await notifyArticlePublished(mockArticle, 'autor@example.com')

    expect(sendEmail).toHaveBeenCalledWith(
      expect.objectContaining({
        to: 'autor@example.com',
        subject: expect.stringContaining('Testing con Jest'),
      })
    )
  })

  test('devuelve { notified: true } cuando el email se envía correctamente', async () => {
    sendEmail.mockResolvedValue({ success: true })
    const result = await notifyArticlePublished(mockArticle, 'a@b.com')
    expect(result).toEqual({ notified: true })
  })

  test('devuelve { notified: false } cuando el email falla', async () => {
    // Tarea 4: simula un fallo del servicio de email
    sendEmail.mockRejectedValue(new Error('SMTP connection failed'))

    const result = await notifyArticlePublished(mockArticle, 'a@b.com')

    // TODO: verifica que el resultado indica fallo sin lanzar el error
    expect(result.notified).toBe(false)
    expect(result.error).toContain('SMTP')
  })
})
