import { test, expect } from '../utils/test.setup'
import {TestSuiteEnum} from "../utils/test.suite.enum";
import {SignupEntity} from "../entities/signup.entity";
import { ApiResponse } from "../backend/interfaces/login.response.interface";
import { faker } from '@faker-js/faker';

test.describe(TestSuiteEnum.REGRESSION_TEST, () => {

    test('Signup with already registered email should display error message', async ({signupAction, homePage, loginSignupPage}) => {
        const signupEntity = new SignupEntity()

        // Register the user for the first time
        await signupAction(signupEntity)

        // Attempt to signup again with the same email
        await homePage.topNavigationBar.clickOnLogout()
        await homePage.topNavigationBar.clickOnSignupLoginLink()
        await loginSignupPage.signupUser(signupEntity.name, signupEntity.email)

        // Verify the duplicate email error is shown
        await expect(loginSignupPage.emailAlreadyExistError).toBeVisible()
    })

    test('Signup with empty name should not proceed to account information', async ({homePage, loginSignupPage, signupPage}) => {
        await homePage.open()
        await homePage.topNavigationBar.clickOnSignupLoginLink()

        // Attempt signup with an empty name
        await loginSignupPage.signupUser('', faker.internet.email())

        // Verify navigation to account information did not happen
        await expect(signupPage.enterAccountInformationLabel).not.toBeVisible()
        await expect(loginSignupPage.signupNameTextbox).toBeVisible()
    })

    test('Signup with invalid email format should not proceed to account information', async ({homePage, loginSignupPage, signupPage}) => {
        await homePage.open()
        await homePage.topNavigationBar.clickOnSignupLoginLink()

        // Attempt signup with a malformed email
        await loginSignupPage.signupUser(faker.person.firstName(), 'invalidemail')

        // Verify navigation to account information did not happen
        await expect(signupPage.enterAccountInformationLabel).not.toBeVisible()
        await expect(loginSignupPage.signupEmailAddressTextbox).toBeVisible()
    })
})

test.describe(TestSuiteEnum.SMOKE_TEST, () => {
    const signupEntity = new SignupEntity()

    test('Valid Signup', async ({homePage, loginSignupPage, signupPage, createdAccountPage, loginClient})=> {
        await homePage.open()
        await expect(await homePage.carousel).toBeVisible()

        //Enter to Signup/Login page and Signup user
        await homePage.topNavigationBar.clickOnSignupLoginLink()
        await loginSignupPage.signupUser(signupEntity.name, signupEntity.email)
        await expect(signupPage.enterAccountInformationLabel).toBeVisible()

        //Signup user
        await signupPage.signupUser(signupEntity)

        //Verify user is created
        await expect(await createdAccountPage.accountCreatedLabel).toBeVisible()
        await expect(await createdAccountPage.congratulationsTitle).toBeVisible()
        await expect(await createdAccountPage.congratulationsTitle).toHaveText("Congratulations! Your new account has been successfully created!")
        await expect(await createdAccountPage.youCanNowLabel).toBeVisible()
        await expect(await createdAccountPage.youCanNowLabel).toHaveText("You can now take advantage of member privileges to enhance your online shopping experience with us.")
        await createdAccountPage.clickContinueButton();

        //Verify user is redirected
        await expect(await homePage.carousel).toBeVisible()

        //Verify the new user can authenticate via the backend
        const loginResponse = await loginClient.login(signupEntity.email, signupEntity.password)
        const loginBody: ApiResponse = await loginResponse.json()
        expect(loginBody.responseCode).toBe(200)
        expect(loginBody.message).toBe('User exists!')
    })
})
