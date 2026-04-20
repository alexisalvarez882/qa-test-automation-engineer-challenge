import { type Page } from '@playwright/test'
import HomePage from '../pages/home.page'
import LoginSignupPage from '../pages/login.signup.page'
import SignupPage from '../pages/signup.page'
import CreatedAccountPage from '../pages/created.account.page'
import { SignupEntity } from '../entities/signup.entity'

/**
 * Performs the complete signup flow
 */
export async function performSignup(page: Page, entity: SignupEntity): Promise<void> {
    const homePage = new HomePage(page)
    const loginSignupPage = new LoginSignupPage(page)
    const signupPage = new SignupPage(page)
    const createdAccountPage = new CreatedAccountPage(page)

    await homePage.open()
    await homePage.topNavigationBar.clickOnSignupLoginLink()
    await loginSignupPage.signupUser(entity.name, entity.email)
    await signupPage.signupUser(entity)
    await createdAccountPage.clickContinueButton()
}