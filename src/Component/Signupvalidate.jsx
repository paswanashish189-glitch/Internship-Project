
const SignupValidate = (
  firstName,
  lastName,
  email,
  password,
  confirmPassword,
  agree
) => {

  const namePattern = /^[A-Z][a-zA-Z]*$/;

  const emailPattern =
    /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

  const passwordPattern =
    /^(?=.*[!@#$%^&*?])[A-Z].*$/;


  if (!namePattern.test(firstName)) {
    return "First Name must start with a capital letter.";
  }

  if (!namePattern.test(lastName)) {
    return "Last Name must start with a capital letter.";
  }

  if (!emailPattern.test(email)) {
    return "Please enter a valid Gmail address.";
  }

  if (password.length < 8) {
    return "Password must be at least 8 characters long.";
  }

  if (!passwordPattern.test(password)) {
    return "Password must start with a capital letter and contain at least one special character.";
  }

  if (password !== confirmPassword) {
    return "Confirm Password must match Password.";
  }

  if (!agree) {
    return "Please agree to the Terms.";
  }

  return null;
};

export default SignupValidate;

