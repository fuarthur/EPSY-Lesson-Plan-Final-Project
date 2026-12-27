module.exports = {
    plugins: {
        tailwindcss: {
            content: ['./index.html', './App.tsx', './{src,components,content}/**/*.{ts,tsx}'],
            theme: {
                extend: {
                    colors: {
                        primary: '#3b82f6',
                        secondary: '#1e293b',
                        accent: '#f59e0b',
                    },
                },
            },
        },
    },
};
