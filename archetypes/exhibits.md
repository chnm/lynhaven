---
title: ""
period: ""
dek: ""
date: {{ .Date }}
weight: 0
thumbnail: ""
---

<!--
  Write the exhibit as normal prose Markdown below the front matter.
  Use ## for section headings.

  Images:    {{ "{{" }}< figure id="..." image="..." alt="..." caption="..." />{{ "}}" }}
             (note the closing "/}}") for a full-width image.
             For an image beside text, add position="left" or "right",
             drop the "/", and wrap the paragraph(s) it should sit
             next to:
               {{ "{{" }}< figure id="..." image="..." alt="..." position="right" >{{ "}}" }}
               Paragraph text goes here, beside the image.
               {{ "{{" }}< /figure >{{ "}}" }}
             enlarge="true" adds a zoomable lightbox on click (either
             form). alt text is expected — pass alt="" only if the
             image is purely decorative (an empty-but-present alt stays
             silent; an omitted alt prints a build warning naming the
             page and image).

  Quotes:    {{ "{{" }}< quote quote="..." attribution="..." >{{ "}}" }}

  Galleries: {{ "{{" }}< gallery heading="..." >{{ "}}" }}
             {{ "{{" }}< gallery-image src="..." alt="..." >{{ "}}" }}
             {{ "{{" }}< /gallery >{{ "}}" }}

  Timelines: {{ "{{" }}< timeline heading="..." >{{ "}}" }}
             {{ "{{" }}< event year="1948" >{{ "}}" }}What happened.{{ "{{" }}< /event >{{ "}}" }}
             {{ "{{" }}< /timeline >{{ "}}" }}

  Citations: end a sentence with [^1], then define it anywhere on the
             page (usually at the end) with:
               [^1]: Full citation text.
             Hugo numbers, links, and back-links footnotes
             automatically — nothing to hand-maintain.

  See content/exhibits/sample.md for a full worked example.
-->
