import axios from "axios";

// In a real deployment this would point at a backend API base URL.
// For this project it fetches the static mock catalog served from /public,
// simulating a real network round trip (including latency + failure states).
const client = axios.create({
  baseURL: process.env.PUBLIC_URL || "",
  timeout: 8000,
});

const SIMULATED_LATENCY_MS = 500;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Fetch the full dessert catalog.
 * @returns {Promise<Array>} list of dessert objects
 * @throws {Error} normalized error with a user-friendly message
 */
export async function fetchDesserts() {
  try {
    await wait(SIMULATED_LATENCY_MS);
    const response = await client.get("/desserts.json");

    if (!Array.isArray(response.data)) {
      throw new Error("Malformed catalog response");
    }

    return response.data;
  } catch (error) {
    if (error.response) {
      // Server responded with a status outside 2xx
      throw new Error(
        `Failed to load catalog (status ${error.response.status}). Please try again.`
      );
    } else if (error.request) {
      // Request was made but no response received
      throw new Error(
        "Network error: couldn't reach the bakery catalog. Check your connection and retry."
      );
    } else {
      throw new Error(error.message || "Something went wrong loading the catalog.");
    }
  }
}

export default { fetchDesserts };
