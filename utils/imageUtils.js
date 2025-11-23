import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system';

// Request permissions and pick from gallery
export const pickImageFromGallery = async () => {
  const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (status !== 'granted') {
    alert('Permission to access gallery is required.');
    return null;
  }
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    quality: 1,
  });
  return result.canceled ? null : result.assets[0].uri;
};

// Request permissions and capture from camera
export const captureImageFromCamera = async () => {
  const { status } = await ImagePicker.requestCameraPermissionsAsync();
  if (status !== 'granted') {
    alert('Permission to access camera is required.');
    return null;
  }
  const result = await ImagePicker.launchCameraAsync({
    allowsEditing: true,
    quality: 1,
  });
  return result.canceled ? null : result.assets[0].uri;
};

// Copy image to app's documentDirectory for persistence
// Images are persisted in FileSystem.documentDirectory to survive app restarts
export const copyImageToAppStorage = async (uri) => {
  try {
    const fileName = uri.split('/').pop();
    const newUri = `${FileSystem.documentDirectory}${fileName}`;
    await FileSystem.copyAsync({ from: uri, to: newUri });
    return newUri;
  } catch (error) {
    alert('Failed to save image. Please try again.');
    return null;
  }
};

// Delete image from app storage
export const deleteImageFromStorage = async (uri) => {
  try {
    await FileSystem.deleteAsync(uri);
  } catch (error) {
    // Ignore if already deleted
  }
};