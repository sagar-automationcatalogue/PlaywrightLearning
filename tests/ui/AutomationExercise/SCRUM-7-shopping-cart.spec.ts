// spec: specs/test_plan_20261228-0830-SCRUM-7.md
// seed: tests/seed.spec.ts
import { test } from "@playwright/test";
import { automationExerciseBaseURL } from "../../../src/config/EnvironmentConfig";
import { AutomationExercise_CartPage } from "../../../src/pages/AutomationExercise_CartPage";
import { AutomationExercise_ProductsPage } from "../../../src/pages/AutomationExercise_ProductsPage";
import { PlaywrightUtils } from "../../../src/utils/PlaywrightUtils";

test.describe("SCRUM-7 Guest Shopping Cart", () => {
    // SCRUM-7: AC-01, AC-03
    test("@smoke @positive @e2e SHOPPING_CART_TC_001 - Add one product with default quantity", async ({ page }) => {
        const productsPage = new AutomationExercise_ProductsPage(page);
        const cartPage = new AutomationExercise_CartPage(page);

        await PlaywrightUtils.navigateToURL(page, automationExerciseBaseURL);
        await productsPage.openHomeAndProductsCatalog();
        await cartPage.openAndVerifyEmptyCart();
        await productsPage.openProductsAndVerifyAuthenticatedState();

        const productName = await productsPage.addFirstAvailableProductWithDefaultQuantity();
        await cartPage.openCartFromConfirmationAndVerifyProduct(productName, "1");
    });

    // SCRUM-7: AC-12
    test("@negative @regression @e2e SHOPPING_CART_TC_010 - Require authentication before guest checkout", async ({ page }) => {
        const productsPage = new AutomationExercise_ProductsPage(page);
        const cartPage = new AutomationExercise_CartPage(page);

        await PlaywrightUtils.navigateToURL(page, automationExerciseBaseURL);
        await productsPage.openHomeAndProductsCatalog();
        await cartPage.openAndVerifyEmptyCart();
        await productsPage.openProductsAndVerifyAuthenticatedState();

        const productName = await productsPage.addFirstAvailableProductWithDefaultQuantity();
        await cartPage.openCartFromConfirmationAndVerifyProduct(productName, "1");
        await cartPage.verifyGuestCheckoutRequiresAuthentication();
    });
});
