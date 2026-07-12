# OSS Text Utils

مجموعة دوال JavaScript صغيرة ومفتوحة المصدر لمعالجة النصوص.

هذا المشروع مناسب لبناء سجل نشاط OSS حقيقي على GitHub:
- كود واضح وقابل للتوسعة
- اختبارات تلقائية
- توثيق وقواعد مساهمة

## Features
- `normalizeWhitespace(text)`
- `wordCount(text)`
- `sentenceCount(text)`
- `uniqueWordCount(text)`
- `toSlug(text)`

## Usage Example

```js
import {
	normalizeWhitespace,
	wordCount,
	sentenceCount,
	uniqueWordCount,
	toSlug,
} from "./src/index.js";

const text = " Hello, open source world. Hello again! ";

console.log(normalizeWhitespace(text)); // "Hello, open source world. Hello again!"
console.log(wordCount(text)); // 6
console.log(sentenceCount(text)); // 2
console.log(uniqueWordCount(text)); // 5
console.log(toSlug(text)); // "hello-open-source-world-hello-again"
```

## Quick Start

1. Install Node.js 18+.
2. Install dependencies (none for now).
3. Run tests:

```bash
npm test
```

## Project Structure

- `src/index.js`: library source
- `test/index.test.js`: unit tests
- `CONTRIBUTING.md`: contribution rules
- `ACTIVITY_PLAN.md`: weekly OSS activity plan

## OSS Activity Plan (Important)

اتبع خطة النشاط في `ACTIVITY_PLAN.md` لمدة 4-6 أسابيع لتكوين سجل موثوق:
- تحسينات كود صغيرة متكررة
- Issues و Pull Requests
- إصدارات (Releases) موثقة

## License

MIT
