const { When, Then } = require('@cucumber/cucumber');
const { ImportPage } = require('../pages/ImportPage');
const { DashboardPage } = require('../pages/DashboardPage');
const fs = require('fs');
const path = require('path');

When('I click on the Import option', async function () {
    try {
        const dashboardPage = new DashboardPage(this.page);
        await dashboardPage.clickImportOption();
    } catch (error) {
        console.error(`Error in "I click on the Import option": ${error.message}`);
    }
});

When('I navigate to the Import Reviews page', async function () {
    try {
        if (!this.importPage) this.importPage = new ImportPage(this.page);
        await this.importPage.navigateToImportReviews();
    } catch (error) {
        console.error(`Error in "I navigate to the Import Reviews page": ${error.message}`);
    }
});

When('I select the import platform {string}', async function (platformName) {
    try {
        if (!this.importPage) this.importPage = new ImportPage(this.page);
        await this.importPage.selectPlatform(platformName);
    } catch (error) {
        console.error(`Error in "I select the import platform ${platformName}": ${error.message}`);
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
    }
});

When('I click on the Import Reviews button', async function () {
    try {
        if (!this.importPage) this.importPage = new ImportPage(this.page);
        await this.importPage.clickImportReviewsButton();
    } catch (error) {
        console.error(`Error in "I click on the Import Reviews button": ${error.message}`);
    }
});

Then('I verify that the import success message appears', async function () {
    try {
        if (!this.importPage) this.importPage = new ImportPage(this.page);
        await this.importPage.verifySuccessMessage();
    } catch (error) {
        console.error(`Error in "I verify that the import success message appears": ${error.message}`);
    }
});

When('I select the platform {string}', async function (platformName) {
    try {
        if (!this.importPage) this.importPage = new ImportPage(this.page);
        await this.importPage.selectPlatform(platformName);
    } catch (error) {
        console.error(`Error in "I select the platform ${platformName}": ${error.message}`);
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
    }
});

When('I click on the Import Post button', async function () {
    try {
        if (!this.importPage) this.importPage = new ImportPage(this.page);
        await this.importPage.clickImportPostButton();
    } catch (error) {
        console.error(`Error in "I click on the Import Post button": ${error.message}`);
    }
});
