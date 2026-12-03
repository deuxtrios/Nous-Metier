import { createTheme } from '@mui/material/styles'
import { pink } from '@mui/material/colors'

const theme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            light: '#5b82e8',
            main: '#2457d6',
            dark: '#1b44ad',
            contrastText: '#fff',
        },
        secondary: {
            light: '#f3c49a',
            main: '#e89956',
            dark: '#b9651e',
            contrastText: '#12263f',
        },
    },
    typography: {
        fontFamily: '"Inter", system-ui, "Segoe UI", Roboto, sans-serif',
    },
    custom: {
        openTitle: '#12263f',
        protectedTitle: pink[400],
    },
})

export default theme