import { Page } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly usernameInput;
    readonly passwordInput;
    readonly loginButton;

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.locator('#user-name'); [cite: 65]
        this.passwordInput = page.locator('#password'); [cite: 66]
        this.loginButton = page.locator('#login-button'); [cite: 67]
    }

    async goto() {
        await this.page.goto('https://www.saucedemo.com/v1/index.html'); [cite: 68]
    }

    async login(username: string, password: string) {
        await this.usernameInput.fill(username); [cite: 70]
        await this.passwordInput.fill(password); [cite: 71]
        await this.loginButton.click(); [cite: 72]
    }
}