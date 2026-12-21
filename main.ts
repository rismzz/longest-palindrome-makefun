// First to Pass: Longest Palindromic Substring (make.fun program/v1, Node 22).
//
// The grader puts each test's lines in /input/<id>.in (the only file in
// /input) and reads answers from /output/<id>.out with the same <id>.
// Standard input is closed and standard output is not the answer, so this
// program reads and writes files, never stdin/stdout (except when given
// explicit file arguments for local testing).
//
// Input: printable ASCII (codes 32-126), one string per line, every line
// ending in LF, at most 5,000 characters per line, 1-20,000 lines, at most
// 1,000,000 bytes. An empty line is a line and its answer is 0; nothing
// after the last LF is a line. Case, spaces and punctuation all count as
// ordinary characters: nothing is folded, trimmed or dropped.
//
// Output: one decimal integer per input line, in order: the length of the
// longest palindromic substring of that line.
//
// Algorithm: Manacher's algorithm, O(n) per line, run directly on the raw
// input bytes. Odd-length radii (d1) and even-length radii (d2) are computed
// in separate passes, so no separator/sentinel characters are ever inserted
// into the data -- lines may freely contain ^, # and $.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';

// Longest palindromic substring length of buf[start..end) (bytes).
function longestPalindrome(buf, start, end, d1, d2) {
  const n = end - start;
  if (n <= 1) return n;
  let best = 1;

  // Odd lengths: d1[i] = number of odd palindromes centred at i, i.e. the
  // longest has length 2*d1[i]-1.
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (
      i - k >= 0 &&
      i + k < n &&
      buf[start + i - k] === buf[start + i + k]
    ) {
      k++;
    }
    d1[i] = k;
    const len = 2 * k - 1;
    if (len > best) best = len;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
  }
  // Whole line already palindrome (odd), or no even palindrome can beat
  // the odd best: skip the even pass entirely.
  if (best >= (n % 2 === 0 ? n : n - 1)) return best;

  // Even lengths: d2[i] = number of even palindromes centred between i-1
  // and i, i.e. the longest has length 2*d2[i].
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (
      i - k - 1 >= 0 &&
      i + k < n &&
      buf[start + i - k - 1] === buf[start + i + k]
    ) {
      k++;
    }
    d2[i] = k;
    const len = 2 * k;
    if (len > best) best = len;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
  }

  return best;
}

function solve(buf) {
  // First pass: find the longest line so the radius buffers are sized once.
  let maxLen = 0;
  let lineStart = 0;
  for (let i = 0; i < buf.length; i++) {
    if (buf[i] === 10) {
      const len = i - lineStart;
      if (len > maxLen) maxLen = len;
      lineStart = i + 1;
    }
  }
  if (lineStart < buf.length) {
    const len = buf.length - lineStart;
    if (len > maxLen) maxLen = len;
  }
  const d1 = new Int32Array(Math.max(maxLen, 1));
  const d2 = new Int32Array(Math.max(maxLen, 1));

  const out = [];
  lineStart = 0;
  for (let i = 0; i < buf.length; i++) {
    if (buf[i] === 10) {
      out.push(longestPalindrome(buf, lineStart, i, d1, d2));
      lineStart = i + 1;
    }
  }
  // Spec: every line ends in LF, so nothing follows the last LF. If a final
  // line without LF ever appears, it is still a line and gets an answer.
  if (lineStart < buf.length) {
    out.push(longestPalindrome(buf, lineStart, buf.length, d1, d2));
  }
  return out.length === 0 ? '' : out.join('\n') + '\n';
}

const argIn = process.argv[2];
const argOut = process.argv[3];
if (argIn) {
  // Local testing only: node main.ts <input-file> [output-file]
  const result = solve(readFileSync(argIn));
  if (argOut) writeFileSync(argOut, result);
  else process.stdout.write(result);
} else {
  const names = readdirSync('/input').filter((name) => name.endsWith('.in'));
  const name = names[0];
  const id = name.slice(0, -3);
  const result = solve(readFileSync('/input/' + name));
  mkdirSync('/output', { recursive: true });
  writeFileSync('/output/' + id + '.out', result);
}
