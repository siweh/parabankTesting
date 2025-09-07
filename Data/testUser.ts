import { User } from './User';
import {faker} from '@faker-js/faker'

export const testUser: User = {
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  address: faker.location.secondaryAddress(),
  city: faker.location.city(),
  state: faker.location.state(),
  zip: faker.location.zipCode(),
  phone: faker.phone.number({ style: 'international'}),
  ssn: faker.phone.number(),
  username: faker.internet.username(),
  password: 'Password@12!',
  confirmPassword: 'Password@12!',
};
