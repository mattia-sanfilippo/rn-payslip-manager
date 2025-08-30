import { StyleSheet } from 'react-native-unistyles';

const fonts = {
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

const sizes = {
    small: 12,
    medium: 16,
    large: 20,
    extraLarge: 24,
};

const lightTheme = {
    colors: {
        primary: '#11181C',
        secondary: '#f5f5f5ff',
        background: '#f5f4f0',
        error: '#D32F2F',
    },
    fonts,
    sizes,
};

const darkTheme = {
    colors: {
        primary: '#FFFFFF',
        secondary: '#f5f5f5ff',
        background: '#11181C',
        error: '#D32F2F',
    },
    fonts,
    sizes,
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