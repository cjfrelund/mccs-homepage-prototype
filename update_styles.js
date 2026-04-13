const fs = require('fs');
let css = fs.readFileSync('/home/captain/Development/Wireframes/Prototype01/styles.css', 'utf8');

css = css.replace(/scroll-snap-type: x mandatory;\n\s*/g, '');
css = css.replace(/scroll-padding-left: 1.5rem;/g, 'scroll-padding-left: 1rem;');
css = css.replace(/scroll-padding-right: 1.5rem;/g, 'scroll-padding-right: 1rem;');
css = css.replace(/scroll-padding-left: 2.5rem;/g, 'scroll-padding-left: 2rem;');
css = css.replace(/scroll-padding-right: 2.5rem;/g, 'scroll-padding-right: 2rem;');

css = css.replace(/padding-left: 1.5rem;/g, 'padding-left: 1rem;');
css = css.replace(/width: 1.5rem;\n\s*margin-left: -1.5rem;/g, 'width: 1rem;\n            margin-left: -1.5rem;'); // keep margin-left as gap is still 1.5rem

css = css.replace(/padding-left: 2.5rem;/g, 'padding-left: 2rem;');
css = css.replace(/width: 2.5rem;/g, 'width: 2rem;');

fs.writeFileSync('/home/captain/Development/Wireframes/Prototype01/styles.css', css);
