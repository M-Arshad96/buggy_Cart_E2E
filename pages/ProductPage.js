const { expect } = require("@playwright/test");

exports.ProductPage = class ProductPage {
  constructor(page) {
    this.page = page;

    this.popularMake = page.getByText("Popular Make Lamborghini(");
    this.selectProductDiablo = page.getByRole("link", {
      name: "Diablo",
      exact: true,
    });
    this.homeButton = page.getByRole("link", { name: "Buggy Rating" });
    this.popularModelLink = page.getByRole("link", { name: "Diablo" });
    this.overallRatingListPage = page
      .locator("my-home")
      .getByRole("link")
      .nth(2);
    this.commentBox = page.getByRole("textbox", {
      name: "Your Comment (optional)",
    });
    this.voteButton = page.getByRole("button", { name: "Vote!" });

    this.clickOnLamborghiniCar = page.getByRole("link", {
      name: "Lamborghini Diablo",
    });
  }

  //Methods

  async clickOnPopularMake() {
    await this.popularMake.click();
    console.log("Popular Make Clicked");
  }
  async clickOnSelectProductDiablo() {
    await this.selectProductDiablo.click();
    console.log("Select Product Diablo Clicked");
  }

  async clickOnHomeButton() {
    await this.homeButton.click();
    console.log("Home Button Clicked");
  }
  async clickOnPopularModelLink() {
    await this.popularModelLink.click();
    console.log("Popular Model Link Clicked");
  }

  async clickOnOverallRatingListPage() {
    await this.overallRatingListPage.click();
    console.log("Overall Rating List Page Clicked");
  }
  async enterCommentInBox(param) {
    if (await this.commentBox.isVisible()) {
      await this.commentBox.fill(param);
    } else {
      console.log("Already Voted");
    }
  }
  async clickOnVoteButton() {
    if (await this.voteButton.isVisible()) {
      await this.voteButton.click();
    } else {
      console.log("Due to already voted, so not clicking");
    }
  }

  async clickOnLamborghini() {
    await this.clickOnLamborghiniCar.waitFor({ state: "visible" });
    await this.clickOnLamborghiniCar.click();
    console.log("Lamborghini Clicked");
  }
};
