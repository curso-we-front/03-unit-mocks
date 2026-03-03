/**
 * Simula un servicio de email.
 * En producción esto llamaría a SendGrid, Mailgun, etc.
 * En tests lo mockearemos para no enviar emails reales.
 */
async function sendEmail({ to, subject, body }) {
  // En una app real: llamada a la API de email
  console.log(`Sending email to ${to}: ${subject}`)
  return { success: true, messageId: 'msg_' + Date.now() }
}

module.exports = { sendEmail }
