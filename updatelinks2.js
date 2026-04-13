const fs = require('fs');
let css = fs.readFileSync('/home/captain/Development/Wireframes/Prototype01/styles.css', 'utf8');

const regex = /\.important-links-full-bleed \{[\s\S]*?\}/;
const replacement = `.important-links-full-bleed {
            width: 100vw;
            margin-left: calc(50% - 50vw);
            padding-left: max(1rem, calc((100vw - 1400px) / 2 + 1rem));
            padding-right: max(1rem, calc((100vw - 1400px) / 2 + 1rem));
        }

        @media (min-width: 768px) {
            .important-links-full-bleed {
                padding-left: max(2rem, calc((100vw - 1400px) / 2 + 2rem));
                padding-right: max(2rem, calc((100vw - 1400px) / 2 + 2rem));
            }
        }

        @media (min-width: 1024px) {
            .important-links-full-bleed {
                padding-left: max(4rem, calc((100vw - 1400px) / 2 + 4rem));
                padding-right: max(4rem, calc((100vw - 1400px) / 2 + 4rem));
            }
        }`;

css = css.replace(regex, replacement);
fs.writeFileSync('/home/captain/Development/Wireframes/Prototype01/styles.css', css);
