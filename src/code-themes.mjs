// Code colours from the www.munim.io blog (tools/blog/templates/prose.css there),
// as Shiki themes for Expressive Code. Quiet ink with a few warm hues; no neon.

const palettes = {
  light: {
    bg: '#F4F2EE',
    fg: '#191816',
    soft: '#63615C',
    comment: '#7D796F',
    keyword: '#9A3B65',
    string: '#3C7536',
    number: '#A3540F',
    title: '#2C5C9E',
    type: '#7446A8',
    tag: '#A8403B',
    meta: '#2F7680',
  },
  dark: {
    bg: '#181715',
    fg: '#EDEBE7',
    soft: '#A3A09A',
    comment: '#8C887F',
    keyword: '#F0A6C8',
    string: '#A9D68F',
    number: '#F2BD7C',
    title: '#91C0F6',
    type: '#CAA9F3',
    tag: '#F39C97',
    meta: '#8FD0D6',
  },
};

function makeTheme(type) {
  const p = palettes[type];
  return {
    name: `munim-${type}`,
    type,
    colors: {
      'editor.background': p.bg,
      'editor.foreground': p.fg,
      'terminal.ansiBlack': type === 'dark' ? '#8E8B85' : p.fg,
      'terminal.ansiRed': p.tag,
      'terminal.ansiGreen': p.string,
      'terminal.ansiYellow': p.number,
      'terminal.ansiBlue': p.title,
      'terminal.ansiMagenta': p.keyword,
      'terminal.ansiCyan': p.meta,
      'terminal.ansiWhite': type === 'dark' ? p.fg : p.soft,
      'terminal.ansiBrightBlack': type === 'dark' ? '#8E8B85' : '#73716B',
      'terminal.ansiBrightRed': p.tag,
      'terminal.ansiBrightGreen': p.string,
      'terminal.ansiBrightYellow': p.number,
      'terminal.ansiBrightBlue': p.title,
      'terminal.ansiBrightMagenta': p.keyword,
      'terminal.ansiBrightCyan': p.meta,
      'terminal.ansiBrightWhite': p.fg,
    },
    tokenColors: [
      { settings: { foreground: p.fg } },
      { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: p.comment, fontStyle: 'italic' } },
      {
        scope: [
          'keyword',
          'storage',
          'storage.type',
          'storage.modifier',
          'constant.language',
          'variable.language',
          'keyword.control',
          'keyword.operator.new',
          'keyword.operator.expression',
          'keyword.operator.logical.python',
        ],
        settings: { foreground: p.keyword },
      },
      { scope: ['keyword.operator', 'punctuation'], settings: { foreground: p.fg } },
      {
        scope: ['string', 'punctuation.definition.string', 'string.template', 'markup.inline.raw', 'markup.raw'],
        settings: { foreground: p.string },
      },
      { scope: ['constant.numeric', 'constant.character', 'constant.other.symbol'], settings: { foreground: p.number } },
      {
        scope: [
          'entity.name.function',
          'support.function',
          'meta.function-call entity.name.function',
          'entity.name.command',
          'support.function.builtin.shell',
          'markup.heading',
          'entity.name.section',
        ],
        settings: { foreground: p.title },
      },
      {
        scope: [
          'entity.name.type',
          'entity.name.class',
          'support.type',
          'support.class',
          'entity.other.inherited-class',
          'support.type.primitive',
          'support.type.builtin',
        ],
        settings: { foreground: p.type },
      },
      { scope: ['support.type.property-name', 'meta.object-literal.key', 'variable.parameter', 'variable.other.property'], settings: { foreground: p.fg } },
      { scope: ['entity.name.tag', 'punctuation.definition.tag'], settings: { foreground: p.tag } },
      { scope: ['entity.other.attribute-name'], settings: { foreground: p.number } },
      { scope: ['meta.decorator', 'entity.name.function.decorator', 'meta.preprocessor', 'variable.other.normal.shell', 'punctuation.definition.variable.shell'], settings: { foreground: p.meta } },
      { scope: ['markup.bold'], settings: { fontStyle: 'bold' } },
      { scope: ['markup.italic'], settings: { fontStyle: 'italic' } },
      { scope: ['markup.underline.link', 'string.other.link'], settings: { foreground: p.title, fontStyle: 'underline' } },
      { scope: ['markup.inserted'], settings: { foreground: p.string } },
      { scope: ['markup.deleted'], settings: { foreground: p.tag } },
    ],
  };
}

export const munimDark = makeTheme('dark');
export const munimLight = makeTheme('light');
