import { useState, useCallback } from "react";
import axios, { AxiosRequestConfig, AxiosError } from "axios";
import { useToast } from "@/components/providers/ToastProvider";

interface UseFetchOptions extends AxiosRequestConfig {
  successMessage?: string;
  errorMessage?: string;
  skipErrorToast?: boolean;
}

export function useFetch() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { showToast } = useToast();

  const request = useCallback(
    async <T>(
      url: string,
      options: UseFetchOptions = {},
    ): Promise<T | null> => {
      setLoading(true);
      setError(null);
      const { successMessage, errorMessage, skipErrorToast, ...axiosOptions } =
        options;

      try {
        const res = await axios(url, axiosOptions);
        const data = res.data;

        if (successMessage) {
          showToast(successMessage, "success");
        }

        return data as T;
      } catch (err: any) {
        let msg = errorMessage || "Something went wrong";

        if (axios.isAxiosError(err)) {
          const axiosError = err as AxiosError<{
            message?: string;
            error?: string;
          }>;
          msg =
            errorMessage ||
            axiosError.response?.data?.message ||
            axiosError.response?.data?.error ||
            axiosError.message ||
            "Request failed";
          console.error("Axios error:", axiosError);
        } else {
          msg = errorMessage || err.message || "Unknown error";
          console.error("Fetch error:", err);
        }

        setError(msg);

        if (!skipErrorToast) {
          showToast(msg, "error");
        }

        return null;
      } finally {
        setLoading(false);
      }
    },
    [showToast],
  );

  return { loading, error, request };
}
