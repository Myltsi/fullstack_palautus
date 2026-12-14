const { test, describe } = require('node:test')
const assert = require('node:assert')
const listHelper = require('../utils/list_helper')

describe('most likes', () => {
  const blogList = [
    {
      _id: '5a422aa71b54a676234d17f8',
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      url: 'http://www.u.arizona.edu/~rubinson/copyright_violations/Go_To_Considered_Harmful.html',
      likes: 5,
      __v: 0
    },
    {
      _id: '5a422b891b54a676234d17fa',
      title: 'First class tests',
      author: 'Robert C. Martin',
      url: 'http://blog.cleancoder.com/uncle-bob/2017/05/05/TestDefinitions.htm',
      likes: 10,
      __v: 0
    },
    {
      _id: '5a422ba71b54a676234d17fb',
      title: 'TDD harms architecture',
      author: 'Robert C. Martin',
      url: 'http://blog.cleancoder.com/uncle-bob/2017/03/03/TDD-Harms-Architecture.html',
      likes: 0,
      __v: 0
    },
    {
      _id: '5a422bc81b54a676234d17fc',
      title: 'The Pragmatic Programmer',
      author: 'Robert C. Martin',
      url: 'https://example.com/pragmatic-programmer',
      likes: 7,
      __v: 0
    },
    {
      _id: '5a422bd91b54a676234d17fd',
      title: 'Readable Code',
      author: 'Ada Lovelace',
      url: 'https://example.com/readable-code',
      likes: 4,
      __v: 0
    }
  ]
    
  test('returns the author with the most likes and the count', () => {
      const result = listHelper.mostLikes(blogList)
      assert.deepStrictEqual(result, { author: 'Robert C. Martin', likes: 17 })
    })
})
