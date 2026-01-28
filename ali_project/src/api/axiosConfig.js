import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://reqres.in/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

/* =========================
   REQUEST INTERCEPTOR
========================= */
axiosInstance.interceptors.request.use(
  (config) => {
    console.log("🚀 Request:", {
      method: config.method?.toUpperCase(),
      url: config.url,
      fullURL: `${config.baseURL}${config.url}`,
      params: config.params,
      data: config.data,
    });

    // Auth token example
    // const token = localStorage.getItem("authToken");
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }

    // API Key (optional)
    if (config.requiresApiKey === true) {
      config.headers["x-api-key"] =
        "reqres_9c58e2a469fe4984bf1dc39255ee611d";
    }

    // Attach metadata
    config.metadata = { startTime: Date.now() };

    return config;
  },
  (error) => {
    console.error("❌ Request Error:", error);
    return Promise.reject(error);
  }
);

/* =========================
   RESPONSE INTERCEPTOR
========================= */
axiosInstance.interceptors.response.use(
  (response) => {
    const startTime = response.config.metadata?.startTime ?? Date.now();
    const duration = Date.now() - startTime;

    console.log("✅ Response:", {
      status: response.status,
      url: response.config.url,
      duration: `${duration}ms`,
      data: response.data,
    });

    return response;
  },
  (error) => {
    if (error.response) {
      console.error("❌ Response Error:", {
        status: error.response.status,
        statusText: error.response.statusText,
        url: error.config?.url,
        data: error.response.data,
      });

      switch (error.response.status) {
        case 400:
          console.error("Bad Request");
          break;
        case 401:
          console.error("Unauthorized");
          break;
        case 403:
          console.error("Forbidden");
          break;
        case 404:
          console.error("Not Found");
          break;
        case 500:
          console.error("Server Error");
          break;
        default:
          console.error("Unexpected Error");
      }
    } else if (error.request) {
      console.error("❌ Network Error:", {
        message: "No response from server",
        url: error.config?.url,
      });
    } else {
      console.error("❌ Error:", error.message);
    }

    return Promise.reject(error);
  }
);

/* =========================
   HELPER METHODS
========================= */
export const get = (url, params = {}, config = {}) =>
  axiosInstance.get(url, { params, ...config });

export const post = (url, data = {}, config = {}) =>
  axiosInstance.post(url, data, config);

export const put = (url, data = {}, config = {}) =>
  axiosInstance.put(url, data, config);

export const patch = (url, data = {}, config = {}) =>
  axiosInstance.patch(url, data, config);

export const del = (url, config = {}) =>
  axiosInstance.delete(url, config);

export default axiosInstance;
