const fs = require('fs');
let css = fs.readFileSync('/home/captain/Development/Wireframes/Prototype01/styles.css', 'utf8');

css = css.replace(/padding-left: max\(2rem, calc\(\(100vw - 1400px\) \/ 2 \+ 2rem\)\);/g, 'padding-left: max(1rem, calc((100vw - 1400px) / 2 + 1rem));');
css = css.replace(/padding-right: max\(2rem, calc\(\(100vw - 1400px\) \/ 2 \+ 2rem\)\);/g, 'padding-right: max(1rem, calc((100vw - 1400px) / 2 + 1rem));');

fs.writeFileSync('/home/captain/Development/Wireframes/Prototype01/styles.css', css);
