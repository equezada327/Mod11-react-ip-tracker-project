import SearchBar from "./components/SearchBar";
import IpDetails from "./components/IpDetails";
import MapView from "./components/MapView";
import { useIpData } from "./hooks/useIpData";
import "./styles/global.css";

function App() {
  const { data, loading, error, fetchIpData } = useIpData();

  return (
    <div>
      <h1>IP Address Tracker</h1>
      <SearchBar onSearch={fetchIpData} />
      {loading && <p>Loading...</p>}
      {error && <p>Error fetching data</p>}
      {data && (
        <>
          <IpDetails data={data} />
          <MapView location={data.location} />
        </>
      )}
    </div>
  );
}

export default App;
