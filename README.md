# UMN Duluth Wacky Places - React Native Maps App
## By Rowan Stratton

## Project Overview

This mobile application was developed as part of a UI/UX assignment to implement Google Maps in a mobile application. I chose to use React Native and Expo to create an interactive map of UMN Duluth campus featuring three "wacky places" marked with custom pins.

![App Overview](./assets/screenshots/main_screen.png)

## Features

- **Interactive Google Maps**: Displays an interactive map centered on UMN Duluth campus
- **Custom Location Markers**: Three distinct markers with custom colors highlighting interesting campus locations
- **Connecting Lines**: Dashed orange lines connecting all points for visual appeal
- **Location Details**: Tapping a marker opens a modal with location details and images
- **Custom Controls**: Campus centering button and day/night mode toggle
- **Responsive Design**: Works on both iOS and Android devices

## Assignment Requirements Met

✅ Created a mobile application using React Native (alternative to Flutter as permitted in the instructions)  
✅ Implemented Google Maps integration  
✅ Added 3 pin drops for favorite locations around UMN Duluth  
✅ Added custom styling to enhance the map appearance  
✅ Implemented location modals with descriptions and images  
✅ Added connecting lines between locations  
✅ Organized code with a modular architecture  

## Screenshots

### Main Map View
![Main Map View](./assets/screenshots/main_screen.png)

### Dark Mode 
![Dark Mode](./assets/screenshots/dark_mode.png)

### First Location
![First location Pin](./assets/screenshots/first_pin_info.png)

### First Location Modal Popup
![First location Pin Popup](./assets/screenshots/modal_of_first_pin.png)

### Second Location
![Second location Pin](./assets/screenshots/second_pin_info.png)

### Second Location Modal Popup
![Second location Pin Popup](./assets/screenshots/second_pin_modal.png)

### Third Location
![Third location Pin](./assets/screenshots/third_pin_info.png)

### Third Location Modal Popup
![Third location Pin Popup](./assets/screenshots/third_pin_modal.png)

### PolyLines
![Polylines Connecting Locations](./assets/screenshots/polylines_to_connect_places.png)


## Technologies Used

- **React Native**: Cross-platform mobile development framework
- **Expo**: Development toolkit for React Native
- **Google Maps API**: For map integration
- **TypeScript**: For type safety and code organization
- **React Native Maps**: For implementing Google Maps in React Native

## Project Structure

The project follows a modular architecture for better organization and maintainability:

```
src/
├── components/
│   ├── MapControls.tsx      # Map control buttons
│   └── PlaceModal.tsx       # Location detail modal
├── constants/
│   ├── locations.ts         # Location data and marker colors
│   └── mapStyles.ts         # Map styling options
├── types/
│   └── index.ts             # TypeScript interface definitions
├── styles/
│   └── styles.ts            # Centralized styling
└── App.tsx                  # Main application component
```

## Featured Locations

1. **Kirby Student Center**
   - The center of the school
   - Coordinates: 46.81838483040986, -92.08559275001437

2. **Library Annex**
   - A quiet study spot with character (and spiders!)
   - Coordinates: 46.819712420030385, -92.08495227909572

3. **Greenhouse**
   - A peaceful indoor garden space on campus
   - Coordinates: 46.81681426324195, -92.0861816822924

## Setup and Running Instructions

### Prerequisites
- Node.js and npm/yarn
- Expo CLI
- React Native development environment
- Google Maps API key

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Expo development server:
   ```bash
   npx expo start
   ```
4. Run on an emulator or scan the QR code with the Expo Go app

### Additional Configuration
My configuration data for Google Maps is located in an .env file for security. It is not contained within this project.


---

*This project was created by Rowan Stratton as an assignment for UI/UX at the University of Minnesota Duluth, March 2025.*