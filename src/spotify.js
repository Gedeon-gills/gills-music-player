import axios from "axios";

const authEndpoint = "https://accounts.spotify.com/authorize";
const clientId = "22d30fd2a4ef40ea8a4193193c1bd4fb";
const redirectUri = "https://abf9939d2908.ngrok-free.app/callback";
const scopes = ["user-library-read", "playlist-read-private"];

export const loginEndpoint = `${authEndpoint}?client_id=${clientId}&response_type=code&redirect_uri=${encodeURIComponent(
  redirectUri
)}&scope=${encodeURIComponent(scopes.join(" "))}&show_dialog=true`;

console.log("Spotify Login URL:", loginEndpoint);

export async function fetchAccessToken(code) {
  const tokenEndpoint = "https://accounts.spotify.com/api/token";
  const body = new URLSearchParams({
    grant_type: "authorization_code",
    code,
    redirect_uri: redirectUri,
    client_id: clientId,
    client_secret: "Y7b7cb692e7bf46a592597b50fd2f4bf2",
  });

  try {
    const response = await axios.post(tokenEndpoint, body);
    return response.data.access_token;
  } catch (error) {
    console.error("Error fetching access token:", error);
    throw error;
  }
}

