import { MapContainer, TileLayer, GeoJSON } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function MapView({ boundary }) {

  if(!boundary) return null;

  return (
    <div className="mt-6">

      <MapContainer
        center={[13.0827,80.2707]}
        zoom={16}
        style={{height:"400px"}}
      >

        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <GeoJSON data={boundary} />

      </MapContainer>

    </div>
  );
}