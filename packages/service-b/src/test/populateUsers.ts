import { userDb } from "../user"
import { faker } from "@faker-js/faker/locale/pt_BR"

function main() {
  for (let count = 0; count <= 10_000; count++) {
    const sex = faker.helpers.arrayElement(["male", "female"])
    const name = faker.person.fullName({ sex: sex })
    userDb.insert({
      gender: sex,
      profilePicture: faker.image.personPortrait({ size: 64, sex: sex }),
      name,
      email: faker.internet.email({
        provider: `fakerJS${faker.string.sample(5)}.dev`
      })
    })
    console.log(`🎉 - ${name} User is created!`)
  }
}

main();
