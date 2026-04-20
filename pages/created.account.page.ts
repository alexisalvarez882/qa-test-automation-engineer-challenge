import { BasePage } from './base.page'

export default class CreatedAccountPage extends BasePage {
    readonly accountCreatedLabel = this.page.getByText("Account Created!")
    readonly congratulationsTitle = this.page.getByText("Congratulations!", {exact: false})
    readonly youCanNowLabel = this.page.getByText("You can now")
    readonly continueButton = this.page.getByTestId("continue-button")

    async open(): Promise<void> {
        await super.open('account_created')
    }

    async clickContinueButton(): Promise<void> {
        await this.continueButton.click()
    }
}
