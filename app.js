const fs = require('fs');

const genders = ['M', 'F'];
const maleNames = ['John', 'Michael', 'Robert', 'William', 'David'];
const femaleNames = ['Anna', 'Mary', 'Patricia', 'Linda', 'Barbara'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones'];

const randChoice = (arr) => arr[Math.floor(Math.random() * arr.length)];

const people = [];

for (let i = 0; i < 20; i++) {
  const gender = randChoice(genders);
  const firstName = gender === 'M' ? randChoice(maleNames) : randChoice(femaleNames);
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  const age = Math.floor(Math.random() * 61) + 18;

  people.push({
    gender,
    firstName,
    lastName,
    age,
  });
}

const data = JSON.stringify(people, null, 2);

fs.writeFile('people.json', data, (err) => {
  if (err) {
    console.log('Something went wrong');
    return;
  }

  console.log('File has been successfully generated! Check people.json');
});
