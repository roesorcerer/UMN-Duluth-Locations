import { Place, MapRegion } from '../types';

export const UMN_DULUTH_LOCATION: MapRegion = {
  latitude: 46.8182,
  longitude: -92.0834,
  latitudeDelta: 0.0122,
  longitudeDelta: 0.0121,
};

export const wackyPlaces: Place[] = [
  {
    id: 1,
    title: "Kirby Student Center",
    description: "The Kirby Student Center where people with actual lives hang out.",
    coordinate: {
      latitude: 46.81838483040986,
      longitude: -92.08559275001437,
    },
    image: require('../assets/images/kirbystudentcenter.png'),
  },
  {
    id: 2,
    title: "Library Annex",
    description: "Where I go to hide, but there are spiders that live here so its scary",
    coordinate: {
      latitude: 46.819712420030385, 
      longitude: -92.08495227909572,
    },
    image: require('../assets/images/libraryannex.png'),
  },
  {
    id: 3,
    title: "Greenhouse",
    description: "I should visit this place more often.",
    coordinate: {
      latitude: 46.81681426324195, 
      longitude: -92.0861816822924,
    },
    image: require('../assets/images/greenhouse.png'),
  },
];

export const getMarkerColor = (id: number): string => {
  switch(id) {
    case 1: return "#FF5252"; // Red
    case 2: return "#536DFE"; // Blue
    case 3: return "#4CAF50"; // Green
    default: return "#FF9800"; // Orange
  }
};