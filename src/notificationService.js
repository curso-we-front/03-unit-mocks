const { sendEmail } = require('./emailService')

/**
 * Notifica a un usuario cuando se publica un artículo.
 * Depende de emailService — en tests mockearemos esa dependencia.
 */
async function notifyArticlePublished(article, authorEmail) {
  try {
    await sendEmail({
      to: authorEmail,
      subject: `Tu artículo "${article.title}" ha sido publicado`,
      body: `El artículo ya está disponible en el blog.`,
    })
    return { notified: true }
  } catch (error) {
    console.error('Error enviando notificación:', error.message)
    return { notified: false, error: error.message }
  }
}

module.exports = { notifyArticlePublished }
