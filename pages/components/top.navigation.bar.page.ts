import {BasePageComponent} from "../base.page.component";

export default class TopNavigationBarPage extends BasePageComponent {
    // ── Navigation Links ──────────────────────────────────────────────────────
    readonly homeLink = this.host.getByRole("link", {name: "Home"})
    readonly productsLink = this.host.getByRole("link", {name: "Products"})
    readonly cartLink = this.host.getByRole("link", {name: "Cart"})
    readonly signupLoginLink = this.host.getByRole("link", {name: "Signup / Login"})
    readonly testCasesLink = this.host.getByRole("link", {name: "Test Cases"})
    readonly apiTestingLink = this.host.getByRole("link", {name: "API Testing"})
    readonly videoTutorialsLink = this.host.getByRole("link", {name: "Video Tutorials"})
    readonly contactUsLink = this.host.getByRole("link", {name: "Contact Us"})
    readonly logoutLink = this.host.getByRole("link", {name: "Logout"})

    // ── Actions on Links ──────────────────────────────────────────────────────
    async clickOnHomeLink(): Promise<void> {
        await this.homeLink.click()
    }

    async clickOnProductsLink(): Promise<void> {
        await this.productsLink.click()
    }

    async clickOnCartLink(): Promise<void> {
        await this.cartLink.click()
    }

    async clickOnSignupLoginLink(): Promise<void> {
        await this.signupLoginLink.click()
    }

    async clickOnTestCasesLink(): Promise<void> {
        await this.testCasesLink.click()
    }

    async clickOnApiTestingLink(): Promise<void> {
        await this.apiTestingLink.click()
    }

    async clickOnVideoTutorialsLink(): Promise<void> {
        await this.videoTutorialsLink.click()
    }

    async clickOnContactUsLink(): Promise<void> {
        await this.contactUsLink.click()
    }

    async clickOnLogout(): Promise<void> {
        await this.logoutLink.click()
    }
}
