import { Platform } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

const iosFonts = {
    inter: {
        regular: 'Inter-Regular',
        medium: 'Inter-Medium',
        bold: 'Inter-Bold',
    },
    encodeSans: {
        regular: 'EncodeSans-Regular',
        medium: 'EncodeSans-Medium',
        bold: 'EncodeSans-Bold',
    },
};

const androidFonts = {
    inter: {
        regular: 'Inter_400Regular',
        medium: 'Inter_500Medium',
        bold: 'Inter_700Bold',
    },
    encodeSans: {
        regular: 'EncodeSans_400Regular',
        medium: 'EncodeSans_500Medium',
        bold: 'EncodeSans_700Bold',
    },
};


const fonts = Platform.select({
    ios: iosFonts,
    android: androidFonts,
    default: androidFonts,
});

const fontSizes = {
    small: 12,
    medium: 16,
    large: 20,
    extraLarge: 24,
    extraExtraLarge: 32,
};

const sizes = {
    small: 8,
    medium: 12,
    large: 16,
    extraLarge: 24,
    extraExtraLarge: 36,
};

const spacing = {
    small: 8,
    medium: 12,
    large: 16,
    extraLarge: 24,
    extraExtraLarge: 32,
};

const lightTheme = {
    colors: {
        primary: '#11181C',
        secondary: '#f5f5f5ff',
        tertiary: "#ffffff",
        background: '#f5f4f0',
        error: '#D32F2F',
    },
    fonts,
    fontSizes,
    sizes,
    spacing,
};

const darkTheme = {
    colors: {
        primary: '#FFFFFF',
        secondary: '#f5f5f5ff',
        tertiary: "#ffffff",
        background: '#11181C',
        error: '#D32F2F',
    },
    fonts,
    fontSizes,
    sizes,
    spacing,
};

const appThemes = {
    light: lightTheme,
    dark: darkTheme,
};


const settings = {
    adaptiveThemes: true,
};

type AppThemes = typeof appThemes;

declare module 'react-native-unistyles' {
    export interface UnistylesThemes extends AppThemes {}
}

StyleSheet.configure({
    settings,
    themes: appThemes,
});