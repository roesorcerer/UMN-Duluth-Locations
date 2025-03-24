import React, { useState, useEffect, useRef } from 'react';
import { View, Alert, Platform, Linking } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE, Polyline } from 'react-native-maps';
import * as Location from 'expo-location';
import * as IntentLauncher from 'expo-intent-launcher';

// Import Components
import MapControls from '../components/MapControls';
import PlaceModal from '../components/PlaceModal';

// Import Styles
import { styles } from '../styles/styles';

// Import Constants
import { UMN_DULUTH_LOCATION, wackyPlaces, getMarkerColor } from '../constants/locations';
import { mapStyles } from '../constants/mapStyles';

// Import Types
import { Place } from '../types';

export default function App() {
  // State
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [locationPermission, setLocationPermission] = useState<boolean>(false);
  const [mapStyle, setMapStyle] = useState('standard');
  
  // Refs
  const mapRef = useRef<MapView>(null);

  // Request location permission
  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setLocationPermission(status === 'granted');
      
      if (status !== 'granted') {
        Alert.alert(
          "Permission Denied",
          "Allow the app to use your location to see yourself on the map.",
          [{ text: "OK" }]
        );
      }
    })();
  }, []);

  // Functions
  const resetLocationPermissions = async () => {
    if (Platform.OS === 'ios') {
      await Linking.openURL('app-settings:');
    } else {
      const { status } = await Location.getForegroundPermissionsAsync();
      IntentLauncher.startActivityAsync(
        IntentLauncher.ActivityAction.APPLICATION_DETAILS_SETTINGS,
        { data: 'package:' + status }
      );
    }
  };

  const showPlaceInfo = (place: Place): void => {
    setSelectedPlace(place);
    setModalVisible(true);
  };

  const toggleMapStyle = () => {
    setMapStyle(mapStyle === 'standard' ? 'night' : 'standard');
  };

  return (
    <View style={styles.container}>
      <MapView 
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        showsUserLocation={locationPermission}
        followsUserLocation={false}
        style={styles.map}
        initialRegion={UMN_DULUTH_LOCATION}
        showsMyLocationButton={false}
        showsCompass={true}
        customMapStyle={mapStyle === 'night' ? mapStyles.night : []}
      >
        <Polyline
          coordinates={wackyPlaces.map(place => place.coordinate)}
          strokeColor="#FF9800"
          strokeWidth={3}
          lineDashPattern={[5, 5]}
        />
        
        {wackyPlaces.map((place) => (
          <Marker
            key={place.id}
            coordinate={place.coordinate}
            title={place.title}
            description={place.description}
            pinColor={getMarkerColor(place.id)}
            onPress={() => showPlaceInfo(place)}
          />
        ))}
      </MapView>
      
      {/* Map Controls */}
      <MapControls 
        mapRef={mapRef}
        centerLocation={UMN_DULUTH_LOCATION}
        mapStyle={mapStyle}
        toggleMapStyle={toggleMapStyle}
      />
      
      {/* Place Details Modal */}
      <PlaceModal 
        visible={modalVisible}
        place={selectedPlace}
        onClose={() => setModalVisible(false)}
      />
    </View>
  );
}