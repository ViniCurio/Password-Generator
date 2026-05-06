function validateLength() {
  const lengthInput = parseInt(document.getElementById("length").value);
  
  return lengthInput;
} 
  
function generatePassword() {
  const length = validateLength();
  const numbers = "0123456789";
  const characteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  const symbols = "!@#$%^&*()_+~`|}{[]:;?><,./-=";
  const error = document.getElementById("erro");

  const character = numbers + (symbols + characteres);

  let password = "";

  if (length < 6 || length > 16) {
    error.textContent = "O número de caracteres deve ser entre 6 e 16.";
  } else { 
      for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * character.length);
      password += character[randomIndex];
    }
  }

  document.getElementById("result").value = password;
  
}


