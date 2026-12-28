import { expect, Locator, Page } from "@playwright/test";
import { automationExerciseBaseURL, joinBaseURL } from "../config/EnvironmentConfig";
import { URLConfig } from "../config/URLConfig";

export class AutomationExercise_CartPage {
    private page: Page;
    private cartLink: Locator;
    private cartRows: Locator;
    private emptyCartMessage: Locator;
    private viewCartConfirmationLink: Locator;
    private checkoutButton: Locator;
    private guestCheckoutPrompt: Locator;
    private registerLoginLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartLink = page.locator("a[href='/view_cart']").first();
        this.cartRows = page.locator("#cart_info_table tbody tr");
        this.emptyCartMessage = page.getByText("Cart is empty!", { exact: false });
        this.viewCartConfirmationLink = page.getByRole("link", { name: "View Cart", exact: true });
        this.checkoutButton = page.locator(".check_out");
        this.guestCheckoutPrompt = page.getByText("Register / Login account to proceed on checkout.", { exact: true });
        this.registerLoginLink = page.getByRole("link", { name: "Register / Login", exact: true });
    }

    async openAndVerifyEmptyCart(): Promise<void> {
        await this.cartLink.click();
        await expect(this.page).toHaveURL(joinBaseURL(automationExerciseBaseURL, URLConfig.UI.AutomationExercise.cartURL));
        await expect(this.emptyCartMessage).toBeVisible();
        await expect(this.cartRows).toHaveCount(0);
    }

    async openCartFromConfirmationAndVerifyProduct(productName: string, quantity: string): Promise<void> {
        await expect(this.viewCartConfirmationLink).toBeVisible();
        await this.viewCartConfirmationLink.click();
        await expect(this.page).toHaveURL(joinBaseURL(automationExerciseBaseURL, URLConfig.UI.AutomationExercise.cartURL));

        const productRow = this.cartRows.filter({
            has: this.page.getByRole("link", { name: productName, exact: true })
        });
        await expect(productRow).toHaveCount(1);
        await expect(productRow.getByRole("heading", { name: productName, exact: true })).toBeVisible();
        await expect(productRow.locator(".cart_quantity button")).toHaveText(quantity);
    }

    async verifyGuestCheckoutRequiresAuthentication(): Promise<void> {
        await expect(this.cartRows.first()).toBeVisible();
        await this.checkoutButton.click();
        await expect(this.guestCheckoutPrompt).toBeVisible();
        await expect(this.registerLoginLink).toBeVisible();
        await expect(this.registerLoginLink).toHaveAttribute("href", URLConfig.UI.AutomationExercise.loginURL);
        await expect(this.page).toHaveURL(joinBaseURL(automationExerciseBaseURL, URLConfig.UI.AutomationExercise.cartURL));
    }
}