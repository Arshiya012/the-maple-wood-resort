/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["*.{html,js,php}"],
  theme: {
    container: {
        padding: '15px',
        center: true,
        screens: {
            sm: '100%',
            md: '750px',
            lg: '970px',
            xl: '1170px',
        },
    },
    fontSize: {
        xs: '14px',
        sm: '15px',
        md: '16px',
        lg: '20px',
        xl: '36px',
        '2xl': '54px',
    },
    screens: { //as per bs3
        '2xl': { max: '1399px' },
        xl: { max: '1199px' },
        lg: { max: '991px' },
        md: { max: '767px' },
        sm: { max: '575px' },
    },
    extend: {
        colors: {
            p: {
                1: 'var(--color-p-1)',
                2: 'var(--color-p-2)',            },
            s: {
                1: 'var(--color-s-1)',
                2: 'var(--color-s-2)',
                3: 'var(--color-s-3)',
                4: 'var(--color-s-4)',
            },
            t: {
                1: 'var(--color-t-1)',
            },
            w: {
                1: 'var(--color-w-1)',
            },
            g : {
                1: 'var(--color-g-1)',
            },
        },
        fontFamily: {
            poppins: ['Poppins', 'sans-serif'],
        },
    },
},
  plugins: [],
}

