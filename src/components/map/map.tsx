import { useRef, useEffect } from 'react';
import { useMap } from '../../hooks/useMap/useMap';
import { Icon, Marker, layerGroup } from 'leaflet';
import {
  URL_DEFAULT_CUSTOM_ICON,
  URL_CURRENT_CUSTOM_ICON,
  MARKER_SIZE,
  MARKER_ANCHOR,
} from '../../const';
import { type Offer, type City, type ClassPage } from '../../types/types';
import 'leaflet/dist/leaflet.css';

type MapProps = {
  offers: Offer[];
  city: City;
  selectedOffer?: Offer | undefined;
  classPage?: ClassPage;
};

const defaultCustomIcon = new Icon({
  iconUrl: URL_DEFAULT_CUSTOM_ICON,
  iconSize: MARKER_SIZE,
  iconAnchor: MARKER_ANCHOR,
});

const currentCustomIcon = new Icon({
  iconUrl: URL_CURRENT_CUSTOM_ICON,
  iconSize: MARKER_SIZE,
  iconAnchor: MARKER_ANCHOR,
});

export function Map({
  city,
  offers,
  selectedOffer,
  classPage = 'cities',
}: MapProps): JSX.Element {
  const mapRef = useRef<HTMLElement | null>(null);
  const map = useMap(mapRef, city);

  useEffect(() => {
    if (map) {
      const markerLayer = layerGroup().addTo(map);
      offers.forEach((offer) => {
        const marker = new Marker({
          lat: offer.location.latitude,
          lng: offer.location.longitude,
        });

        marker
          .setIcon(
            selectedOffer !== undefined && offer.id === selectedOffer.id
              ? currentCustomIcon
              : defaultCustomIcon,
          )
          .addTo(markerLayer);
      });

      return () => {
        map.removeLayer(markerLayer);
      };
    }
  }, [map, offers, selectedOffer]);

  return <section className={`${classPage}__map map`} ref={mapRef} />;
}
