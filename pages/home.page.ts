import { BasePage } from './base.page'

export default class HomePage extends BasePage {
    readonly carousel = this.page.locator("#slider-carousel")

    async open(): Promise<void> {
        await super.open('')
    }
}
