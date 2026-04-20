import { faker } from '@faker-js/faker'
import {TitleEnum} from "../utils/title.enum";

export class SignupEntity {
    name!: string
    email!: string
    title!: TitleEnum
    password!: string
    birthDateDay!: string
    birthDateMonth!: string
    birthDateYear!: string
    newsletter!: boolean
    receiveSpecialOffers!: boolean
    firstName!: string
    lastName!: string
    company!: string
    address!: string
    addressTwo!: string
    country!: string
    state!: string
    city!: string
    zipCode!: number
    mobileNumber!: number

    constructor() {
        this.email = faker.internet.email()
        this.password = process.env.PLAYWRIGHT_DEFAULT_PASSWORD as string
        this.name = faker.person.firstName()
        this.country = "United States"
        this.state = "New York"
        this.title = TitleEnum.MR
        this.birthDateDay = "1"
        this.birthDateMonth = "January"
        this.birthDateYear = "1990"
        this.newsletter = true
        this.receiveSpecialOffers = true
        this.company = "Test Company"
        this.firstName = "Test " + faker.person.firstName()
        this.lastName = "Automation " + faker.person.lastName()
        this.address = faker.location.streetAddress()
        this.addressTwo = faker.location.streetAddress()
        this.city = faker.location.city()
        this.state = faker.location.state()
        this.zipCode = Number(faker.location.zipCode().replace(/\D/g, ''))
        this.mobileNumber = Number(faker.string.numeric(9))
    }
}