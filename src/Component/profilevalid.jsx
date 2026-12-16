const ProfileValidate = (formData) => {
  const newErrors = {};

  // 1. Full Name
  if (!formData.fullName?.trim()) {
    newErrors.fullName = "Full name is required";
  }

  // 2. Email
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email?.trim() || "")) {
    newErrors.email = "Enter a valid email address";
  }

  // 3. Date of Birth
  if (!formData.dob) {
    newErrors.dob = "Date of birth is required";
  } else {
    const dobPattern = /^\d{4}-\d{2}-\d{2}$/;
    const dobDate = new Date(`${formData.dob}T00:00:00`);

    if (
      !dobPattern.test(formData.dob) ||
      Number.isNaN(dobDate.getTime()) ||
      dobDate.getFullYear() !== Number(formData.dob.slice(0, 4)) ||
      dobDate.getMonth() + 1 !== Number(formData.dob.slice(5, 7)) ||
      dobDate.getDate() !== Number(formData.dob.slice(8, 10))
    ) {
      newErrors.dob = "Enter a valid date with a 4-digit year";
    } else if (dobDate > new Date()) {
      newErrors.dob = "Future date is not allowed";
    }
  }

  // 4. Phone Number - Only 10 digits allowed
  if (!/^[0-9]{10}$/.test(formData.phone || "")) {
    newErrors.phone = "Phone number must contain exactly 10 digits";
  }

  // 5. Street Address
  const street = formData.street?.trim() || "";

  if (street.length < 5) {
    newErrors.street = "Enter a valid street address";
  } else {
    const emailMatches = street.match(/[^\s@]+@[^\s@]+/g) || [];

    if (
      emailMatches.some(
        (email) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      )
    ) {
      newErrors.street = "Enter a valid email address";
    }
  }

  // 6. PIN Code - Only 6 digits allowed
  if (!/^[0-9]{6}$/.test(formData.pinCode || "")) {
    newErrors.pinCode = "PIN code must contain exactly 6 digits";
  }

  // 7. City
  if (!/^[A-Za-z]+(?:[\s-][A-Za-z]+)*$/.test(formData.city?.trim() || "")) {
    newErrors.city = "Enter a valid city name";
  }

  // 8. Country
  if (!/^[A-Za-z]+(?:[\s-][A-Za-z]+)*$/.test(formData.country?.trim() || "")) {
    newErrors.country = "Enter a valid country name";
  }

  // 9. GitHub Profile
  if (
    !/^https:\/\/(www\.)?github\.com\/[A-Za-z0-9-]+\/?$/.test(
      formData.github?.trim() || ""
    )
  ) {
    newErrors.github = "Enter a valid GitHub profile URL";
  }

  return newErrors;
};

export default ProfileValidate;