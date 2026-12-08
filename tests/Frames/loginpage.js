class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = '[name="username"]';
    this.password = "input[placeholder='Password']";
    this.signinButton = "button[type='submit']";
  }

  async loginToApplication() {
    await this.page.fill(this.username, "Admin");
    await this.page.fill(this.password, "admin123");
    await this.page.click(this.signinButton);
  }
}

module.exports = LoginPage;