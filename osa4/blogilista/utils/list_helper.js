const _ = require('lodash')

const dummy = (blogs) => {
  return 1
}

const totalLikes = (blogList) => {
  const total = blogList.reduce((sum, blog) => {
    return sum + blog.likes
  }, 0)
  return total
}

const favoriteBlog = (blogList) => {
    const favorite = blogList.reduce((prev, current) => {
        return (prev.likes > current.likes) ? prev : current
    }, {})
    return favorite
}

const mostBlogs = (blogList) => {
  const authorCounts = _.countBy(blogList, 'author')
  const [author, blogs] =
    _.maxBy(_.toPairs(authorCounts), (pair) => pair[1]) || []

  return { author, blogs }
}

const mostLikes = (blogList) => {
  const authorLikes = _.reduce(blogList, (result, blog) => {
    result[blog.author] = (result[blog.author] || 0) + blog.likes
    return result
  }, {})
  const [author, likes] = _.maxBy(_.toPairs(authorLikes), (pair) => pair[1]) || []
  return { author, likes }
}

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  mostBlogs,
  mostLikes
}