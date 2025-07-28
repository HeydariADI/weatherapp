"use client";

export default function HomePage() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;

  const fetchWeather = async (e) => {
    e.preventDefault();
    setError(null);
    setWeatherData(null);
    if (!city) {
      setError("Please enter a city name.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Could not fetch weather data.");
      }

      const data = await response.json();
      setWeatherData(data);
    } catch (err) {
      setError(
        err.message || "Failed to fetch weather data. Please try again."
      );
      console.error("Weather fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-400 to-purple-600 p-4">
      <h1 className="text-4xl font-bold text-white mb-8">Weather Dashboard</h1>

      <form
        onSubmit={fetchWeather}
        className="flex flex-col sm:flex-row gap-4 mb-8 w-full max-w-md"
      >
        <input
          type="text"
          placeholder="Enter city name..."
          className="p-3 rounded-lg flex-grow border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition duration-300 text-lg font-semibold"
          disabled={loading}
        >
          {loading ? "Loading..." : "Get Weather"}
        </button>
      </form>

      {error && (
        <p className="text-red-300 bg-red-800 p-3 rounded-lg mb-4 max-w-md text-center">
          {error}
        </p>
      )}

      {weatherData && (
        <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            {weatherData.name}, {weatherData.sys.country}
          </h2>
          <p className="text-5xl font-extrabold text-blue-600 mb-4">
            {Math.round(weatherData.main.temp)}°C
          </p>
          <img
            src={`http://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
            alt={weatherData.weather[0].description}
            className="mx-auto w-24 h-24"
          />
          <p className="text-xl text-gray-700 mb-4 capitalize">
            {weatherData.weather[0].description}
          </p>
          <div className="grid grid-cols-2 gap-4 text-left text-gray-600">
            <div>
              <p>
                Humidity:{" "}
                <span className="font-semibold">
                  {weatherData.main.humidity}%
                </span>
              </p>
              <p>
                Wind Speed:{" "}
                <span className="font-semibold">
                  {weatherData.wind.speed} m/s
                </span>
              </p>
            </div>
            <div>
              <p>
                Min Temp:{" "}
                <span className="font-semibold">
                  {Math.round(weatherData.main.temp_min)}°C
                </span>
              </p>
              <p>
                Max Temp:{" "}
                <span className="font-semibold">
                  {Math.round(weatherData.main.temp_max)}°C
                </span>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
