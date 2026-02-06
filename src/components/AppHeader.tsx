import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  I18nManager,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../constants/ThemeProvider';

type HeaderIcon =
  | { type: 'vector'; name: string }
  | { type: 'local'; source: any }
  | { type: 'network'; uri: string };

interface Props {
  title: string;
  leftIcon?: HeaderIcon;
  rightIcon?: HeaderIcon;
  onLeftPress?: () => void;
  onRightPress?: () => void;

}

export default function AppHeader({
  title,
  leftIcon,
  rightIcon,
  onLeftPress,
  onRightPress,

}: Props) {
  const { colors, fonts } = useTheme();
  const isRTL = I18nManager.isRTL;

  const textColor = '#FFFFFF';

  const renderIcon = (icon?: HeaderIcon, onPress?: () => void) => {
    if (!icon) return <View style={styles.iconSpace} />;

    let content = null;

    if (icon.type === 'vector') {
      content = <Icon name={icon.name as any} size={28} color={textColor} />;
    } else if (icon.type === 'local') {
      content = <Image source={icon.source} style={styles.image} />;
    } else if (icon.type === 'network') {
      content = <Image source={{ uri: icon.uri }} style={styles.image} />;
    }

    return (
      <TouchableOpacity onPress={onPress} style={styles.iconBtn}>
        {content}
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.primary }]}>
      <View style={[styles.row, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
        {renderIcon(leftIcon, onLeftPress)}
        <View style={{ alignItems: 'center', flex: 1, flexDirection: 'row', justifyContent: 'center' }}>
           <Icon name="leaf-sharp" size={25} color={colors.white} />
          <Text style={[styles.title, { color: textColor, fontFamily: fonts.bold,marginLeft: 8 }]}>
            {title}
          </Text>
         
        </View>

        {renderIcon(rightIcon, onRightPress)}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 14,
    paddingBottom: 14,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(255,255,255,0.15)',
  },
  row: {
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 16,
  },
  iconBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconSpace: {
    width: 36,
    height: 36,
  },
  image: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
  },
});
