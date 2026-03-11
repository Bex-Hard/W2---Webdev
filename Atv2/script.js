const form = document.getElementById("bookReviewForm");
const reviewerName = document.getElementById("reviewerName");
const reviewerEmail = document.getElementById("reviewerEmail");
const bookName = document.getElementById("bookName");
const score = document.getElementById("score");
const review = document.getElementById("review");
const successMessage = document.getElementById("successMessage");
const charCounter = document.querySelector(".char-counter");

function setError(input, message) {
  const formGroup = input.closest(".form-group");
  const errorElement = formGroup.querySelector(".error-message");

  input.classList.add("input-error");
  errorElement.textContent = message;
}

function clearError(input) {
  const formGroup = input.closest(".form-group");
  const errorElement = formGroup.querySelector(".error-message");

  input.classList.remove("input-error");
  errorElement.textContent = "";
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validateForm() {
  let isValid = true;

  const nameValue = reviewerName.value.trim();
  const emailValue = reviewerEmail.value.trim();
  const bookValue = bookName.value.trim();
  const scoreValue = score.value.trim();
  const reviewValue = review.value.trim();

  clearError(reviewerName);
  clearError(reviewerEmail);
  clearError(bookName);
  clearError(score);
  clearError(review);
  successMessage.textContent = "";

  if (!nameValue) {
    setError(reviewerName, "O nome do avaliador é obrigatório.");
    isValid = false;
  } else if (nameValue.length > 50) {
    setError(reviewerName, "O nome do avaliador deve ter no máximo 50 caracteres.");
    isValid = false;
  }

  if (!emailValue) {
    setError(reviewerEmail, "O email é obrigatório.");
    isValid = false;
  } else if (!isValidEmail(emailValue)) {
    setError(reviewerEmail, "Digite um email válido.");
    isValid = false;
  }

  if (!bookValue) {
    setError(bookName, "O nome do livro é obrigatório.");
    isValid = false;
  } else if (bookValue.length > 50) {
    setError(bookName, "O nome do livro deve ter no máximo 50 caracteres.");
    isValid = false;
  }

  if (!scoreValue) {
    setError(score, "A pontuação é obrigatória.");
    isValid = false;
  } else {
    const parsedScore = Number(scoreValue);

    if (!Number.isInteger(parsedScore) || parsedScore < 0 || parsedScore > 10) {
      setError(score, "A pontuação deve ser um número inteiro entre 0 e 10.");
      isValid = false;
    }
  }

  if (!reviewValue) {
    setError(review, "A crítica é obrigatória.");
    isValid = false;
  } else if (reviewValue.length > 500) {
    setError(review, "A crítica deve ter no máximo 500 caracteres.");
    isValid = false;
  }

  return isValid;
}

review.addEventListener("input", () => {
  charCounter.textContent = `${review.value.length}/500`;
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!validateForm()) {
    return;
  }

  const reviewData = {
    reviewerName: reviewerName.value.trim(),
    reviewerEmail: reviewerEmail.value.trim(),
    bookName: bookName.value.trim(),
    score: Number(score.value.trim()),
    review: review.value.trim()
  };

  localStorage.setItem("bookReview", JSON.stringify(reviewData));

  successMessage.textContent = "Avaliação enviada com sucesso e salva no localStorage.";
  form.reset();
  charCounter.textContent = "0/500";
});