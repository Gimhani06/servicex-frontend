const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
// Helper function to parse Backend responses and error messages
const handleResponse = async (response) => {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    // Backend RegistrationExceptionHandler sends errors under the "error" key
    const errorMessage =
      data.error ||
      data.message ||
      (data.errors && Object.values(data.errors)[0]) ||
      'Something went wrong. Please try again.';
    throw new Error(errorMessage);
  }

  return data;
};

export const registerUser = async (userData) => {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      fullName: userData.fullName,
      email: userData.email,
      phoneNumber: userData.phoneNumber,
      password: userData.password,
      districtOrCity: userData.districtOrCity,
    }),
  });

  return handleResponse(response);
};

export const loginUser = async (credentials) => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: credentials.email,
      password: credentials.password,
    }),
  });

  const data = await handleResponse(response);

  // Store JWT accessToken and user details from LoginResponse
  if (data.accessToken) {
    localStorage.setItem('token', data.accessToken);
    localStorage.setItem(
      'user',
      JSON.stringify({
        id: data.id,
        fullName: data.fullName,
        email: data.email,
        role: data.role,
      })
    );
  }

  return data;
};

export const logoutUser = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};