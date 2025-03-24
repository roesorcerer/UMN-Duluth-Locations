// Define your interfaces/types here
export interface Place {
    id: number;
    title: string;
    description: string;
    coordinate: {
      latitude: number;
      longitude: number;
    };
    image: any;
  }
  
  export interface MapRegion {
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  }