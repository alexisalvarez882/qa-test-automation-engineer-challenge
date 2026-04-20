import { test, expect } from '../utils/test.setup'
import { ApiResponse, GetUserDetailsResponse } from '../backend/interfaces/login.response.interface'
import { SignupEntity } from '../entities/signup.entity'
import { TestSuiteEnum } from '../utils/test.suite.enum'
import { performSignup } from '../utils/fixtures'

test.describe(TestSuiteEnum.REGRESSION_TEST, () => {
    let signupEntity: SignupEntity

    test.beforeAll(async ({ browser }) => {
        signupEntity = new SignupEntity()

        // Register a fresh user via UI so the positive API tests have a real account to work with
        const context = await browser.newContext()
        const page = await context.newPage()

        await performSignup(page, signupEntity)

        await context.close()
    })

    // ── Positive Tests ─────────────────────────────────────────────────────────

    test('POST verifyLogin - valid credentials should return 200', async ({ loginClient }) => {
        const response = await loginClient.login(signupEntity.email, signupEntity.password)
        const body: ApiResponse = await response.json()

        expect(body.responseCode).toBe(200)
        expect(body.message).toBe('User exists!')
    })

    test('GET getUserDetailByEmail - valid email should return 200 with correct user data', async ({ loginClient }) => {
        const response = await loginClient.getUserDetails(signupEntity.email)
        const body: GetUserDetailsResponse = await response.json()

        expect(body.responseCode).toBe(200)
        expect(body.user.email).toBe(signupEntity.email)
        expect(body.user.first_name).toBe(signupEntity.firstName)
        expect(body.user.last_name).toBe(signupEntity.lastName)
        expect(body.user.company).toBe(signupEntity.company)
        expect(body.user.country).toBe(signupEntity.country)
    })

    // ── Negative Tests ─────────────────────────────────────────────────────────

    test('POST verifyLogin - wrong password should return 403', async ({ loginClient }) => {
        const response = await loginClient.login(signupEntity.email, 'wrong_password_123!')
        const body: ApiResponse = await response.json()

        expect(body.responseCode).toBe(404)
        expect(body.message).toBe('User not found!')
    })

    test('POST verifyLogin - non-existent email should return 404', async ({ loginClient }) => {
        const response = await loginClient.login('ghost_user_nonexistent@fake-domain.xyz', 'anypassword')
        const body: ApiResponse = await response.json()

        expect(body.responseCode).toBe(404)
        expect(body.message).toBe('User not found!')
    })

    test('GET getUserDetailByEmail - non-existent email should return 404', async ({ loginClient }) => {
        const response = await loginClient.getUserDetails('ghost_user_nonexistent@fake-domain.xyz')
        const body: ApiResponse = await response.json()

        expect(body.responseCode).toBe(404)
        expect(body.message).toBe('Account not found with this email, try another email!')
    })
})