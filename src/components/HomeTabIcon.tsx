import React from 'react';
import { Image, ImageStyle, ImageSourcePropType } from 'react-native';
import { images } from '../assets';

interface HomeTabIconProps {
  focused: boolean;
  size?: number;
  style?: ImageStyle;
  focusedImage?: ImageSourcePropType;
  unfocusedImage?: ImageSourcePropType;
  focusedColor?: string;
  unfocusedColor?: string;
}

const HomeTabIcon: React.FC<HomeTabIconProps> = ({
  focused,
  size = 24,
  style,
  focusedImage = images.home,
  unfocusedImage = images.homeLine,
  focusedColor = '#3B82F6',
  unfocusedColor = '#6B7280',
}) => {
  const imageStyle: ImageStyle = {
    width: size,
    height: size,
    tintColor: focused ? focusedColor : unfocusedColor,
    marginBottom: focused ? 10 : 0,
  };

  return (
    <Image
      source={focused ? focusedImage : unfocusedImage}
      style={style ? [imageStyle, style] : imageStyle}
      resizeMode="contain"
    />
  );
};

export default HomeTabIcon;
