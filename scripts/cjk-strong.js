'use strict';

// 讓緊鄰標點的 **粗體** 在中文裡正常顯示,例如「**語言模型（language model）**的」。
// CommonMark 規則要求這種 ** 旁邊有空白,中文通常沒有,否則會直接顯示星號。
const STRONG = /^\*\*(?=[^\s*])([^*\n]*[^\s*])\*\*/;
const PUNCT_EDGE = /^[\p{P}\p{S}]|[\p{P}\p{S}]$/u;

hexo.extend.filter.register('marked:extensions', extensions => {
  extensions.push({
    name: 'cjkStrong',
    level: 'inline',
    start: src => src.indexOf('**'),
    tokenizer(src) {
      const match = STRONG.exec(src);
      if (!match || !PUNCT_EDGE.test(match[1])) return;
      return {
        type: 'cjkStrong',
        raw: match[0],
        tokens: this.lexer.inlineTokens(match[1])
      };
    },
    renderer(token) {
      return `<strong>${this.parser.parseInline(token.tokens)}</strong>`;
    }
  });
});
