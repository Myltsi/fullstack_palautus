const mongoose = require('mongoose')

const password = process.argv[2]
const name = process.argv[3]
const number = process.argv[4]
const url = `mongodb+srv://iiromyllyneva_db_user:${password}@cluster0.g912pfb.mongodb.net/phonebook?retryWrites=true&w=majority&appName=Cluster0`
const phonebookSchema = new mongoose.Schema({
  name: String,
  number: String,
})
const Person = mongoose.model('Person', phonebookSchema)


if (process.argv.length < 3 || process.argv.length === 4 || process.argv.length > 5) {
  console.log('give password or give password, name and number as arguments')
  process.exit(1)
}

mongoose.set('strictQuery', false)
mongoose.connect(url, { family: 4 })

if (process.argv.length === 3) {
  Person.find({}).then(result => {
    result.forEach(person => {
      console.log(person)
    })
    mongoose.connection.close()
  })
}

if (process.argv.length === 5)
{

  const person = new Person({
    name: name,
    number: number,
  })

  person.save().then(() => {
    console.log('added person ' + name + ' number ' + number + ' to phonebook')
    mongoose.connection.close()
  })
}