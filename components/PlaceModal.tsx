import React from 'react';
import { Modal, View, Text, Image, TouchableOpacity } from 'react-native';
import { styles } from '../styles/styles';
import { Place } from '../types';

interface PlaceModalProps {
  visible: boolean;
  place: Place | null;
  onClose: () => void;
}

const PlaceModal: React.FC<PlaceModalProps> = ({ visible, place, onClose }) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          {place && (
            <>
              <Text style={styles.modalTitle}>{place.title}</Text>
              <Image 
                source={place.image}
                style={styles.modalImage}
                resizeMode="cover"
              />
              <Text style={styles.modalDescription}>{place.description}</Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={onClose}
              >
                <Text style={styles.closeButtonText}>Close</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
};

export default PlaceModal;