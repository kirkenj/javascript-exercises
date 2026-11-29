const CURRENT_YEAR = new Date().getFullYear()

const getAge = (person) => (person.yearOfDeath === undefined ? CURRENT_YEAR : person.yearOfDeath) - person.yearOfBirth


const findTheOldest = function (people) {
    let oldest = people[0]
    oldest.age = getAge(people[0])
    for (let i = 1; i < people.length; i++){
        people[i].age = getAge(people[i])
        oldest = oldest === undefined || people[i].age > oldest.age ? people[i] : oldest 
    }

    return oldest;
};

// Do not edit below this line
module.exports = findTheOldest;
