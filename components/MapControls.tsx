import React from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import { styles } from '../styles/styles';
import  MapView  from 'react-native-maps';
import { MapRegion } from '../types';

interface MapControlsProps {
  mapRef: React.RefObject<MapView>;
  centerLocation: MapRegion;
  mapStyle: string;
  toggleMapStyle: () => void;
}

const MapControls: React.FC<MapControlsProps> = ({ 
  mapRef, 
  centerLocation, 
  mapStyle, 
  toggleMapStyle 
}) => {
  const centerOnLocation = () => {
    mapRef.current?.animateToRegion(centerLocation, 1000);
  };

  return (
    <>
      {/* Center on campus button */}
      <TouchableOpacity
        style={styles.locateButton}
        onPress={centerOnLocation}
      >
        <View style={styles.locateButtonInner}>
          <Text style={styles.locateButtonIcon}>🏫</Text>
        </View>
      </TouchableOpacity>
      
      {/* Toggle map style button */}
      <TouchableOpacity
        style={styles.styleButton}
        onPress={toggleMapStyle}
      >
        <View style={styles.styleButtonInner}>
          <Text style={styles.styleButtonText}>{mapStyle === 'standard' ? '🌙' : '☀️'}</Text>
        </View>
      </TouchableOpacity>
    </>
  );
};

export default MapControls;