import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Fix for default marker icon in Leaflet + React
const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

export default function Map() {
  return (
    <MapContainer 
      center={[-16.6521, -49.2818]} 
      zoom={13} 
      scrollWheelZoom={false} 
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={[-16.6521, -49.2818]}>
        <Popup>
          <div className="font-sans">
            <strong className="text-brand-blue">DS Soluções Elétricas</strong><br/>
            Setor Urias Magalhães, Goiânia - GO<br/>
            CEP: 74565-310
          </div>
        </Popup>
      </Marker>
      <Marker position={[-16.7118, -49.2435]}>
        <Popup>Aparecida de Goiânia - Atendimento Rápido</Popup>
      </Marker>
      <Marker position={[-16.7081, -49.1235]}>
        <Popup>Senador Canedo - Suporte Técnico</Popup>
      </Marker>
      <Marker position={[-16.6492, -49.4935]}>
        <Popup>Trindade - Instalações e Manutenção</Popup>
      </Marker>
      <Marker position={[-16.5878, -49.3491]}>
        <Popup>Goianira - Segurança e Elétrica</Popup>
      </Marker>
      <Marker position={[-16.7869, -49.2648]}>
        <Popup>Hidrolândia - Projetos Especiais</Popup>
      </Marker>
    </MapContainer>
  );
}
