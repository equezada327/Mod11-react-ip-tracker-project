function IpDetails({ data }) {
  if (!data) return null;

  const { ip, isp, location } = data;

  return (
    <div className="ip-details">
      <h2>IP Details</h2>
      <ul>
        <li><strong>IP Address:</strong> {ip}</li>
        <li><strong>ISP:</strong> {isp}</li>
        <li><strong>Location:</strong> {location.city}, {location.region}, {location.country}</li>
        <li><strong>Timezone:</strong> UTC {location.timezone}</li>
      </ul>
    </div>
  );
}

export default IpDetails;
