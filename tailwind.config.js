module.exports = {
  future: {
    hoverOnlyWhenSupported: true
  },
  plugins: [
    require('daisyui')
  ],
  daisyui: {
    themes: [
      {
        // youvendo: colours of www.youvendo.de (ink, paper, lime). See YOUVENDO.md.
        docuseal: {
          'color-scheme': 'light',
          primary: '#d0d42f',
          secondary: '#e7e7df',
          accent: '#d0d42f',
          neutral: '#0c0d0d',
          'base-100': '#f4f4f0',
          'base-200': '#e7e7df',
          'base-300': '#dcdcd2',
          'base-content': '#0c0d0d',
          '--rounded-btn': '1.9rem',
          '--tab-border': '2px',
          '--tab-radius': '.5rem'
        }
      }
    ]
  }
}
