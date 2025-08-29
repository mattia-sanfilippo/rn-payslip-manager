import { StyleSheet } from 'react-native-unistyles';

const lightTheme = {
    colors: {
        primary: '#11181C',
        secondary: '#f5f5f5ff',
        background: '#f5f4f0',
        error: '#D32F2F',
    },
};

const darkTheme = {
    colors: {
        primary: '#FFFFFF',
        secondary: '#f5f5f5ff',
        background: '#11181C',
        error: '#D32F2F',
    },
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