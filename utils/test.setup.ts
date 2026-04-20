// Handler of pageobjects
import { test as base, expect } from '@playwright/test'
import LoginSignupPage from "../pages/login.signup.page";
import HomePage from "../pages/home.page";
import SignupPage from "../pages/signup.page";
import CreatedAccountPage from "../pages/created.account.page";
import { LoginClient } from "../backend/login.client";
import { SignupEntity } from "../entities/signup.entity";
import { performSignup } from "./fixtures";

export type PageObjects = {
    loginSignupPage: LoginSignupPage
    homePage: HomePage
    signupPage: SignupPage
    createdAccountPage: CreatedAccountPage
    loginClient: LoginClient
    signupAction: (entity: SignupEntity) => Promise<void>
}

export const test = base.extend<PageObjects>({
    loginSignupPage: async ({ page }, use) => {
        await use(new LoginSignupPage(page))
    },
    homePage: async ({ page }, use) => {
        await use(new HomePage(page))
    },
    signupPage: async ({ page }, use) => {
        await use(new SignupPage(page))
    },
    createdAccountPage: async ({ page }, use) => {
        await use(new CreatedAccountPage(page))
    },
    loginClient: async ({ request }, use) => {
        await use(new LoginClient(request))
    },
    signupAction: async ({ page }, use) => {
        await use((entity: SignupEntity) => performSignup(page, entity))
    },
})

export { expect, Page, Locator, Response } from '@playwright/test'
