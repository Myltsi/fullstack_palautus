const blog = require('../models/blog')
const User = require('../models/user')

const initialBlogs = [
  {
    title: 'Testiblogi 1',
    author: 'Testi Testonen',
    url: 'https://example.com/react-testing',
    likes: 7,
  },
  {
    title: 'Test-driven development',
    author: 'Testaaja',
    url: 'https://example.com/tdd',
    likes: 12,
  },
]

const initialBlogsForUser = userId =>
  initialBlogs.map(blog => ({ ...blog, user: userId }))

const nonExistingId = async () => {
  const blog = new blog({ title: 'willremovethissoon' })
  await blog.save()
  await blog.deleteOne()

  return blog._id.toString()
}

const blogsInDb = async () => {
  const blogs = await blog.find({})
  return blogs.map(blog => blog.toJSON())
}

const usersInDb = async () => {
  const users = await User.find({})
  return users.map(u => u.toJSON())
}

module.exports = {
  initialBlogs, initialBlogsForUser, nonExistingId, blogsInDb, usersInDb
}