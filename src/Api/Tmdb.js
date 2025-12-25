const API_TOKEN = import.meta.env.VITE_TMDB_TOKEN;

/**
 * دالة لجلب البيانات من TMDB API
 * @param {string} endpoint - نهاية الرابط الخاص بالـ API (مثال: /search/movie?query=inception)
 * @returns {Promise<Object>} - البيانات المستلمة من API
 */
export const tmdbFetch = async (endpoint) => {
  try {
    const response = await fetch(`https://api.themoviedb.org/3${endpoint}`, {
      headers: {
        Authorization: `Bearer ${API_TOKEN}`,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch data: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("TMDB Fetch Error:", error);
    return { results: [] }; // لتجنب كسر الصفحة عند الخطأ
  }
};

export default tmdbFetch;
