// Newer Node versions removed buffer.SlowBuffer, but jsonwebtoken still depends on a
// package (buffer-equal-constant-time) that needs it. Must be imported first in index.js.
import buffer from "node:buffer"

if (!buffer.SlowBuffer) {
  buffer.SlowBuffer = buffer.Buffer
}
