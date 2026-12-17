const blog = require('../models/blog')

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

module.exports = {
  initialBlogs, nonExistingId, blogsInDb
}