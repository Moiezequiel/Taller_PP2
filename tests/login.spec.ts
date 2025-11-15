import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage'; [cite: 93]
import { ProductsPage } from '../pages/ProductsPage'; [cite: 94]

test('Login exitoso en SauceDemo con POM', async ({ page }) => { [cite: 95]
    const loginPage = new LoginPage(page); [cite: 96]
    const productsPage = new ProductsPage(page); [cite: 97, 98]

    await loginPage.goto(); [cite: 99]
    await loginPage.login('standard_user', 'secret_sauce'); [cite: 100]
    
    await productsPage.verifyIsOnProductsPage(); [cite: 104]
    await expect(productsPage.title).toHaveText('Products'); [cite: 107]
});