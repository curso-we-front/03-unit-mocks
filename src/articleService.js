/**
 * Tarea 1: Servicio de artículos con callback.
 */
function processArticles(articles, onEach) {
  return articles.map(article => {
    onEach(article)
    return { ...article, processed: true }
  })
}

module.exports = { processArticles }
