const { expect } = require('@playwright/test');

class PagesPage {
    constructor(page) {
        this.page = page;
    }

    async clickCreatePageButton() {
        console.log('Clicking on the Create Page button');
        await this.page.waitForLoadState('domcontentloaded');
        await this.page.waitForTimeout(3000); // 3 seconds fixed wait

        const url = this.page.url();
        const title = await this.page.title();
        console.log(`Current URL: ${url}`);
        console.log(`Current Title: ${title}`);

        const createPageBtn = this.page.locator('button').filter({ hasText: 'Create Page' }).first();
        try {
            await createPageBtn.waitFor({ state: 'visible', timeout: 30000 });
            await createPageBtn.click();
            console.log('Clicked on the Create Page button.');
        } catch (e) {
            console.log('Create Page button not found or not clickable.');
            // Dump page content to console if possible, or just list visible buttons
            const buttons = await this.page.locator('button').allInnerTexts();
            console.log(`Visible buttons: ${buttons.join(', ')}`);
            throw e;
        }
    }

    async selectFirstFiveReviews() {
        console.log('Selecting first 5 reviews...');
        // await this.page.waitForLoadState('networkidle'); // Removed to avoid timeout
        const container = this.page.locator('#page-feed-list-container');
        try {
            await container.waitFor({ state: 'visible', timeout: 60000 }); // Increased timeout
        } catch (e) {
            console.log(`Timeout waiting for #page-feed-list-container. Current URL: ${this.page.url()}`);
            throw e;
        }

        // Assuming checkboxes are input type='checkbox' inside the container
        const checkboxes = container.locator('input[type="checkbox"]');

        // Wait for at least one checkbox to be visible to ensure content loaded
        await checkboxes.first().waitFor({ state: 'visible', timeout: 30000 });

        const count = await checkboxes.count();
        console.log(`Found ${count} checkboxes.`);

        for (let i = 0; i < 5 && i < count; i++) {
            await checkboxes.nth(i).click();
            console.log(`Selected review ${i + 1}`);
        }
    }

    async clickSaveAndNext() {
        console.log('Clicking Save & Next button...');
        const btn = this.page.getByText("Save & Next").first();
        try {
            await btn.waitFor({ state: 'visible', timeout: 30000 });
            await btn.click();
            console.log('Clicked Save & Next button.');
        } catch (e) {
            console.log('Save & Next button not found or not clickable.');
            throw e;
        }
    }

    async clickSaveAndShare() {
        console.log('Clicking Save & Share button...');
        const btn = this.page.getByText("Save & Share").first();
        try {
            await this.page.waitForTimeout(2000);
            await btn.waitFor({ state: 'visible', timeout: 30000 });
            await btn.click();
            console.log('Clicked Save & Share button.');
        } catch (e) {
            console.log('Save & Share button not found or not clickable.');
            throw e;
        }
    }
}

module.exports = { PagesPage };
