import { BasePage } from './base.page'

export default class LoginSignupPage extends BasePage {
    readonly loginEmailTextbox = this.page.getByTestId("login-email")
    readonly passwordTextbox = this.page.getByTestId("login-password")
    readonly loginButton = this.page.getByTestId("login-button")
    readonly signupNameTextbox = this.page.getByTestId("signup-name")
    readonly signupEmailAddressTextbox = this.page.getByTestId("signup-email")
    readonly signupButton = this.page.getByTestId("signup-button")
    readonly emailAlreadyExistError = this.page.getByText("Email Address already exist!")

    async open(): Promise<void> {
        await super.open('login')
    }

    async enterLoginEmail(email: string): Promise<void> {
        await this.loginEmailTextbox.fill(email)
    }

    async enterPassword(password: string): Promise<void> {
        await this.passwordTextbox.fill(password)
    }

    async clickLoginButton(): Promise<void> {
        await this.loginButton.click()
    }

    async enterSignupName(name: string): Promise<void> {
        await this.signupNameTextbox.fill(name)
    }

    async enterSignupEmailAddress(email: string): Promise<void> {
        await this.signupEmailAddressTextbox.fill(email)
    }

    async clickSignupButton(): Promise<void> {
        await this.signupButton.click()
    }

    async loginUser(email: string, password: string): Promise<void> {
        await this.enterLoginEmail(email)
        await this.enterPassword(password)
        await this.clickLoginButton()
    }

    async signupUser(name: string, email: string): Promise<void> {
        await this.enterSignupName(name)
        await this.enterSignupEmailAddress(email)
        await this.clickSignupButton()
    }
}
