document.querySelector('.btn1').addEventListener('click', function () {
    document.getElementById('formContainer').classList.add('active');
    const formHTML = `
    <form class="form">
      <div class="flex-column">
        <label>Email </label>
      </div>
      <div class="inputForm">
        <input type="text" class="input" placeholder="Enter your Email">
      </div>

      <div class="flex-column">
        <label>Password </label>
      </div>
      <div class="inputForm">
        <input type="password" class="input" placeholder="Enter your Password">
      </div>

      <div class="flex-row">
        <div>
          <input type="checkbox">
          <label>Remember me </label>
        </div>
        <span class="span">Forgot password?</span>
      </div>

      <button class="button-submit">Sign In</button>
      <p class="p">Don't have an account? <span class="span">Sign Up</span></p>
      <p class="p line">Or With</p>

      <div class="flex-row">
        <button class="btn google">Google</button>
        <button class="btn apple">Apple</button>
      </div>
    </form>
  `;

    document.getElementById('formContainer').innerHTML = formHTML;
});