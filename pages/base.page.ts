//BASE PAGE for all the pageobjects
import { type Page } from '@playwright/test'
import TopNavigationBarPage from "./components/top.navigation.bar.page";

export abstract class BasePage {
    topNavigationBar: TopNavigationBarPage

    constructor(readonly page: Page) {
        this.topNavigationBar = new TopNavigationBarPage(this.page.locator("#header"))
    }

    async open(path:string) {
        await this.page.goto(path, {waitUntil: "load"})
    }
}
