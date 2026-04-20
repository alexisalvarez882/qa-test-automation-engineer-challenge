import { BasePage } from './base.page'
import {SignupEntity} from "../entities/signup.entity";

export default class SignupPage extends BasePage {
    readonly mrRadioButton = this.page.locator("input[type='radio'][value='Mr']")
    readonly mrsRadioButton = this.page.locator("input[type='radio'][value='Mrs']")
    readonly nameTextbox = this.page.getByTestId("name")
    readonly emailTextbox = this.page.locator("#email")
    readonly passwordTextbox = this.page.getByRole("textbox", {name: "password"})
    readonly daysSelector = this.page.getByTestId("days")
    readonly monthSelector = this.page.getByTestId("months")
    readonly yearSelector =  this.page.getByTestId("years")
    readonly newsLetterCheckbox = this.page.locator("#newsletter")
    readonly receiveSpecialOffersCheckbox = this.page.locator("#optin")
    readonly firstNameTextbox = this.page.getByTestId("first_name")
    readonly lastNameTextbox = this.page.getByTestId("last_name")
    readonly companyTextbox = this.page.getByTestId("company")
    readonly addressTextbox = this.page.getByTestId("address")
    readonly addressTwoTextbox = this.page.getByTestId("address2")
    readonly countrySelector = this.page.getByTestId("country")
    readonly stateTextbox = this.page.getByTestId("state")
    readonly cityTextbox = this.page.getByTestId("city")
    readonly zipCodeTextbox = this.page.getByTestId("zipcode")
    readonly mobileNumberTextbox = this.page.getByTestId("mobile_number")
    readonly createAccountButton = this.page.getByRole("button", {name: "Create Account"})
    readonly enterAccountInformationLabel = this.page.getByText("Enter Account Information")

    async open(): Promise<void> {
        await super.open('signup')
    }

    async selectGender(gender: string): Promise<void> {
        if (gender === "Mr") {
            await this.mrRadioButton.click()
        } else {
            await this.mrsRadioButton.click()
        }
    }

    async enterName(name: string): Promise<void> {
        await this.nameTextbox.fill(name)
    }

    async enterEmail(email: string): Promise<void> {
        await this.emailTextbox.fill(email)
    }

    async enterPassword(password: string): Promise<void> {
        await this.passwordTextbox.fill(password)
    }

    async selectBirthday(day: string, month: string, year: string): Promise<void> {
        await this.daysSelector.selectOption({label: day})
        await this.monthSelector.selectOption({label: month})
        await this.yearSelector.selectOption({label: year})
    }

    async clickCreateAccountButton(): Promise<void> {
        await this.createAccountButton.click()
    }

    async enterFirstName(firstName: string): Promise<void> {
        await this.firstNameTextbox.fill(firstName)
    }

    async enterLastName(lastName: string): Promise<void> {
        await this.lastNameTextbox.fill(lastName)
    }

    async enterCompany(company: string): Promise<void> {
        await this.companyTextbox.fill(company)
    }

    async enterAddress(address: string): Promise<void> {
        await this.addressTextbox.fill(address)
    }

    async enterAddressTwo(addressTwo: string): Promise<void> {
        await this.addressTwoTextbox.fill(addressTwo)
    }

    async selectCountry(country: string): Promise<void> {
        await this.countrySelector.selectOption({label: country})
    }

    async enterState(state: string): Promise<void> {
        await this.stateTextbox.fill(state)
    }

    async enterCity(city: string): Promise<void> {
        await this.cityTextbox.fill(city)
    }

    async enterZipCode(zipCode: number): Promise<void> {
        await this.zipCodeTextbox.fill(zipCode.toString())
    }

    async enterMobileNumber(mobileNumber: number): Promise<void> {
        await this.mobileNumberTextbox.fill(mobileNumber.toString())
    }

    async checkNewsLetterCheckbox(): Promise<void> {
        await this.newsLetterCheckbox.check()
    }

    async checkReceiveSpecialOffersCheckbox(): Promise<void> {
        await this.receiveSpecialOffersCheckbox.check()
    }

    async signupUser(signupEntity: SignupEntity): Promise<void> {
        if(signupEntity === undefined) {
            throw new Error("SignupEntity is undefined")
        }

        await this.selectGender(signupEntity.title)
        await this.enterPassword(signupEntity.password)
        await this.selectBirthday(signupEntity.birthDateDay, signupEntity.birthDateMonth, signupEntity.birthDateYear)
        if(signupEntity.newsletter) {
            await this.checkNewsLetterCheckbox();
        }
        if(signupEntity.receiveSpecialOffers) {
            await this.checkReceiveSpecialOffersCheckbox();
        }
        await this.enterFirstName(signupEntity.firstName)
        await this.enterLastName(signupEntity.lastName)
        await this.enterCompany(signupEntity.company)
        await this.enterAddress(signupEntity.address)
        await this.enterAddressTwo(signupEntity.addressTwo)
        await this.selectCountry(signupEntity.country)
        await this.enterState(signupEntity.state)
        await this.enterCity(signupEntity.city)
        await this.enterZipCode(signupEntity.zipCode)
        await this.enterMobileNumber(signupEntity.mobileNumber)
        await this.clickCreateAccountButton()
    }
}
