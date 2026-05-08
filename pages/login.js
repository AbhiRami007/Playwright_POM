class Login {
  constructor(page) {
    this.page = page;
    this.usernameInput = this.page.getByRole("textbox", { name: "Username" });
    this.passwordInput = this.page.getByRole("textbox", { name: "Password" });
    this.loginButton = this.page.getByRole("button", { name: "Login" });
  }
  async gotoLoginPage() {
    await this.page.goto("https://the-internet.herokuapp.com/login");
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    0;
  }
}

export default Login;
