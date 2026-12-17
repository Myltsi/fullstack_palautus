const { test, after, beforeEach, describe} = require('node:test')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const assert = require('node:assert')
const helper = require('./test_helper')
const blog = require('../models/blog')

const api = supertest(app)

beforeEach(async () => {
    await blog.deleteMany({})

    let blogObject = new blog(helper.initialBlogs[0])
    await blogObject.save()

    blogObject = new blog(helper.initialBlogs[1])
    await blogObject.save()
})

describe('when there is initially some blogs saved', () => {
    test('blogs are returned as json', async () => {
        await api
        .get('/api/blogs')
        .expect(200)
        .expect('Content-Type', /application\/json/)
    })

    test('all blogs are returned', async () => {
        const response = await api.get('/api/blogs')

        assert.strictEqual(response.body.length, helper.initialBlogs.length)
    })

    test('a specific blog is within the returned blogs', async () => {
        const response = await api.get('/api/blogs')

         const contents = response.body.map(e => e.title)
        assert(contents.includes('Testiblogi 1'), true)
    })

    test('blogs have an "id" property', async () => {
        const blogs = await helper.blogsInDb()

        for (const blog of blogs) {
        assert.ok(
        Object.prototype.hasOwnProperty.call(blog, 'id'),
        'blog is missing the id property'
    )
  }
})

})

describe('addition of a new blog', () => {
  
    test('a valid blog can be added ', async () => {
        const newBlog = {
            title: 'Testiblogi 3',
            author: 'Testi Testonen',
            url: 'https://example.com/testiblogi-3',
            likes: 0,
    }

    await api
        .post('/api/blogs')
        .send(newBlog)
        .expect(201)
        .expect('Content-Type', /application\/json/)

    const blogsAtEnd = await helper.blogsInDb()
     assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length + 1)

    const contents = blogsAtEnd.map(n => n.title)
     assert(contents.includes('Testiblogi 3'))
    })

    test('if likes property is missing from the request, it will default to 0', async () => {
    const newBlog = {
        title: 'Testiblogi 4',
        author: 'Testi Testonen',
        url: 'https://example.com/testiblogi-4',
    }

    await api
        .post('/api/blogs')
        .send(newBlog)
        .expect(201)
        .expect('Content-Type', /application\/json/)

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length + 1)

    const contents = blogsAtEnd.map(n => n.likes)
    assert(contents.includes(0))
    })

    test('blog without title and url is not added', async () => {
    const BlogWithoutTitle = {
        author: 'Testi Testonen',
        url: 'https://example.com/testiblogi-4',
         likes: 0,
    }

    await api
        .post('/api/blogs')
        .send(BlogWithoutTitle)
        .expect(400)

    const BlogWithoutUrl = {
        title: 'Testiblogi 5',
        author: 'Testi Testonen',
        likes: 0,
  }

    await api
        .post('/api/blogs')
        .send(BlogWithoutUrl)
        .expect(400)

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)
    })
})

after(async () => {
  await mongoose.connection.close()
})