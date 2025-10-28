let generateBtn = document.querySelector(".generate-btn");
let input = document.querySelector("input");
let copyBtn = document.querySelector("i");
let password = "";
let passwordToast = document.querySelector(".password-toast");


generateBtn.addEventListener("click", () => {
  const passwordCharacters = [
    ..."abcdefghijklmnopqrstuvwxyz",
    ..."abcefghijiklmnopqrstuwxyz".toUpperCase(),
    ..."1234567890",
    ...'~@#$%%^^&**(()_+{{}|:<>:"',
  ];
  console.log(passwordCharacters);

  const minLength = 8;
  const maxLength = 20;
  let password = arrayShuffler(passwordCharacters, maxLength, minLength);

  input.value = password;
});

const arrayShuffler = (passwordCharacters, max, min) => {
  const passwordLength = Math.floor(Math.random() * (max - min + 1)) + min;
  let result = "";

  for (let i = 0; i < passwordLength; i++) {
    result += passwordCharacters[Math.floor(Math.random() * passwordCharacters.length)];
  }

  return result;
};

copyBtn.addEventListener("click", () => {
  const password = input.value;
  if (!password) return;
  try {
      navigator.clipboard.writeText(password);
    passwordToast.textContent = "Password Copied"
      passwordToast.classList.add("active");
      setTimeout(() => {
          passwordToast.classList.remove("active");
      }, 2000);
      
    
  } catch (error) {
    console.error("Failed to copy", err);
  }
});

