const { When, Then } = require('@cucumber/cucumber');
const { ImportPage } = require('../pages/ImportPage');
const { DashboardPage } = require('../pages/DashboardPage');
const { PagesPage } = require('../pages/PagesPage');
const fs = require('fs');
const path = require('path');

When('I click on the Import option', async function () {
    try {
        const dashboardPage = new DashboardPage(this.page);
        await dashboardPage.clickImportOption();
    } catch (error) {
        console.error(`Error in "I click on the Import option": ${error.message}`);
        throw error;
    }
});

When('I navigate to the Import Reviews page', async function () {
    try {
        if (!this.importPage) this.importPage = new ImportPage(this.page);
        await this.importPage.navigateToImportReviews();
    } catch (error) {
        console.error(`Error in "I navigate to the Import Reviews page": ${error.message}`);
        throw error;
    }
});

When('I select the import platform {string}', async function (platformName) {
    try {
        if (!this.importPage) this.importPage = new ImportPage(this.page);
        await this.importPage.selectPlatform(platformName);
    } catch (error) {
        console.error(`Error in "I select the import platform ${platformName}": ${error.message}`);
        throw error;
    }
});

When('I read the JSON file, find the URL for platform {string}, and enter it into the URL text box', async function (platform) {
    try {
        if (!this.importPage) this.importPage = new ImportPage(this.page);
        const dataPath = path.resolve(__dirname, '../importlinks.json');
        const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
        const entry = data.find(item => item.platform === platform);

        if (entry) {
            await this.importPage.enterUrl(entry.link, platform);
        } else {
            throw new Error(`URL for platform ${platform} not found in JSON`);
        }
    } catch (error) {
        console.error(`Error in "I read the JSON file... for ${platform}": ${error.message}`);
        throw error;
    }
});

When('I click on the Import Reviews button', async function () {
    try {
        if (!this.importPage) this.importPage = new ImportPage(this.page);
        await this.importPage.clickImportReviewsButton();
    } catch (error) {
        console.error(`Error in "I click on the Import Reviews button": ${error.message}`);
        throw error;
    }
});

Then('I verify that the import success message appears', async function () {
    try {
        if (!this.importPage) this.importPage = new ImportPage(this.page);
        await this.importPage.verifySuccessMessage();
    } catch (error) {
        console.error(`Error in "I verify that the import success message appears": ${error.message}`);
        throw error;
    }
});

When('I select the platform {string}', async function (platformName) {
    try {
        if (!this.importPage) this.importPage = new ImportPage(this.page);
        await this.importPage.selectPlatform(platformName);
    } catch (error) {
        console.error(`Error in "I select the platform ${platformName}": ${error.message}`);
        throw error;
    }
});

When('I read the JSON file and enter the URL for {string}', async function (platform) {
    try {
        if (!this.importPage) this.importPage = new ImportPage(this.page);
        const dataPath = path.resolve(__dirname, '../importlinks.json');
        const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
        const entry = data.find(item => item.platform === platform);

        if (entry) {
            await this.importPage.enterUrl(entry.link, platform);
        } else {
            throw new Error(`URL for platform ${platform} not found in JSON`);
        }
    } catch (error) {
        console.error(`Error in "I read the JSON file... for ${platform}": ${error.message}`);
        throw error;
    }
});

When('I click on the Import Post button', async function () {
    try {
        if (!this.importPage) this.importPage = new ImportPage(this.page);
        await this.importPage.clickImportPostButton();
    } catch (error) {
        console.error(`Error in "I click on the Import Post button": ${error.message}`);
        throw error;
    }
});

Then('I close the import modal', async function () {
    try {
        if (!this.importPage) this.importPage = new ImportPage(this.page);
        await this.importPage.closeImportModal();
    } catch (error) {
        console.error(`Error in "I close the import modal": ${error.message}`);
        throw error;
    }
});

When('I click on the Pages link', async function () {
    try {
        if (!this.importPage) this.importPage = new ImportPage(this.page);
        await this.importPage.clickPagesLink();
    } catch (error) {
        console.error(`Error in "I click on the Pages link": ${error.message}`);
        throw error;
    }
});

When('I click on the Create Page button', async function () {
    try {
        if (!this.pagesPage) this.pagesPage = new PagesPage(this.page);
        await this.pagesPage.clickCreatePageButton();
    } catch (error) {
        console.error(`Error in "I click on the Create Page button": ${error.message}`);
        throw error;
    }
});

When('I select the first 5 reviews', async function () {
    try {
        if (!this.pagesPage) this.pagesPage = new PagesPage(this.page);
        await this.pagesPage.selectFirstFiveReviews();
    } catch (error) {
        console.error(`Error in "I select the first 5 reviews": ${error.message}`);
        throw error;
    }
});

When('I click on Save and Next button', async function () {
    try {
        if (!this.pagesPage) this.pagesPage = new PagesPage(this.page);
        await this.pagesPage.clickSaveAndNext();
    } catch (error) {
        console.error(`Error in "I click on Save and Next button": ${error.message}`);
        throw error;
    }
});

When('I click on Save and Share button', async function () {
    try {
        if (!this.pagesPage) this.pagesPage = new PagesPage(this.page);
        await this.pagesPage.clickSaveAndShare();
    } catch (error) {
        console.error(`Error in "I click on Save and Share button": ${error.message}`);
        throw error;
    }
});
