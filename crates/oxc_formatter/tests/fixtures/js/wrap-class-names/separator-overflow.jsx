// What follows the string on its line counts toward whether the quoted form fits:
// a trailing `,` past the print width turns it into a template.
const b = clsx("aaaaaaaaaa bbbbbbbbbb cccccccccc dddddddddd eeeeeeeeee ffffffffff gggggggggg");

// A preserved boundary space counts toward the last line, next to the delimiter.
const a = clsx(x + " aaaaaaaaaa bbbbbbbbbb cccccccccc dddddddddd eeeeeeeeee ffffffffff " + y);
