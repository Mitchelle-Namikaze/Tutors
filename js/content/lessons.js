// All lesson notes. Edit the text here; lesson ids must stay the same because saved progress uses them.
// core: three quiz questions per lesson, correct answer first. The other seven are in quizzes.js.
export const courses = {
  "web": {
    "slug": "web-development-1",
    "title": "Web Design 1",
    "level": "SSS1",
    "description": "HTML, CSS and JavaScript, starting from zero.",
    "weeks": [
      {
        "title": "Start from zero: HTML5",
        "theme": "Understand the web, markup, HTML5 and the structure of a page.",
        "lessonIds": [
          "web-01",
          "web-02",
          "web-03"
        ]
      },
      {
        "title": "Build pages with HTML",
        "theme": "Use text, lists, links, images, tables and simple forms.",
        "lessonIds": [
          "web-04",
          "web-05",
          "web-06"
        ]
      },
      {
        "title": "Style with CSS",
        "theme": "Understand CSS rules and the inline, internal and external methods.",
        "lessonIds": [
          "web-07",
          "web-08",
          "web-09"
        ]
      },
      {
        "title": "Add behaviour with JavaScript",
        "theme": "Learn JavaScript basics and combine HTML, CSS and JavaScript.",
        "lessonIds": [
          "web-10",
          "web-11",
          "web-12"
        ]
      }
    ],
    "lessons": [
      {
        "id": "web-01",
        "week": 1,
        "title": "How the web works",
        "summary": "Begin with no assumed knowledge. Learn what the internet and World Wide Web are, what a website is, what a markup language does, and why modern lessons use HTML5.",
        "duration": "3 hours",
        "sections": [
          {
            "heading": "What is the internet?",
            "text": "The internet is a worldwide network of connected computers, phones, servers and other devices. These devices communicate using agreed rules so that information can travel from one place to another. The internet is the large network; it is not the same thing as a website."
          },
          {
            "heading": "What is the World Wide Web?",
            "text": "The World Wide Web (the Web) is a service that uses the internet. It allows people to open linked pages and other resources through a web browser. A website is usually a group of related pages that belong together. A web page is one page or document inside that website."
          },
          {
            "heading": "What happens when you open a website?",
            "points": [
              "You enter a web address or click a link.",
              "Your browser requests the page from a web server.",
              "The server sends files such as HTML, CSS, JavaScript and images.",
              "The browser reads those files and displays the page.",
              "HTML describes the content, CSS describes its appearance, and JavaScript can make the page respond to actions."
            ]
          },
          {
            "heading": "What is a markup language?",
            "text": "A markup language uses labels called tags to describe the parts and meaning of a document. HTML is a markup language because tags identify things such as headings, paragraphs, links, images and tables. HTML is not a programming language: it does not normally make decisions or repeat instructions. It describes the structure of content."
          },
          {
            "heading": "Why do we learn HTML5?",
            "text": "HTML5 is the modern HTML standard commonly taught for building web pages. It brought useful native elements and features such as audio, video, canvas, and semantic elements like header, nav, main, section and footer. It also gives us a clear document declaration: <!DOCTYPE html>. We use HTML5 because it is supported by modern browsers and helps us create meaningful, accessible pages without relying on old plug-ins."
          },
          {
            "heading": "The three technologies in this course",
            "points": [
              "HTML5 = structure and meaning. Think of the walls, rooms and labels of a building.",
              "CSS = presentation. Think of paint, decoration, spacing and furniture.",
              "JavaScript = behaviour. Think of lights, switches and actions that respond when someone interacts.",
              "This course covers only HTML, CSS and JavaScript. We will not use React, Bootstrap, PHP or databases in this foundation month."
            ]
          }
        ],
        "vocabulary": [
          [
            "Internet",
            "A worldwide network connecting devices."
          ],
          [
            "World Wide Web",
            "Linked pages and resources accessed over the internet."
          ],
          [
            "Website",
            "A collection of related web pages."
          ],
          [
            "Web browser",
            "Software that requests and displays web pages."
          ],
          [
            "Markup language",
            "A language that labels the structure and meaning of content."
          ],
          [
            "HTML5",
            "The modern HTML standard used to structure web content."
          ]
        ],
        "code": "<!-- HTML describes the structure of a page -->\n<h1>Welcome to my website</h1>\n<p>I am learning how the web works.</p>\n\n<!-- CSS controls the appearance -->\n<style>\n  h1 { color: royalblue; }\n</style>\n\n<!-- JavaScript adds behaviour -->\n<script>\n  alert(\"Hello, learner!\");\n</script>",
        "activity": "Open a browser and visit two familiar websites. Identify one heading, one paragraph, one link and one image on each. In your notebook, explain which part HTML, CSS and JavaScript might be responsible for.",
        "challenge": "Explain the difference between the internet, the Web, a website and a web page without reading the notes. Then explain why HTML is called a markup language.",
        "tutorTip": "Do not begin by asking the learner to memorise tags. Use the building analogy: HTML is the structure, CSS is the design, and JavaScript is the behaviour. Ask the learner to describe a familiar website before opening VS Code.",
        "core": [
          [
            "Which statement best describes the internet?",
            [
              "A worldwide network connecting devices",
              "A single website",
              "A program used only for typing"
            ],
            "The internet connects devices and networks around the world."
          ],
          [
            "What is the World Wide Web?",
            [
              "Linked pages and resources accessed through the internet",
              "A type of keyboard",
              "The same thing as a computer monitor"
            ],
            "The Web is a service that uses the internet to provide linked pages and resources."
          ],
          [
            "Why is HTML called a markup language?",
            [
              "It labels the structure and meaning of content",
              "It edits photographs",
              "It controls the computer power supply"
            ],
            "HTML tags mark content such as headings, paragraphs, links and images."
          ]
        ]
      },
      {
        "id": "web-02",
        "week": 1,
        "title": "Your first HTML page",
        "summary": "Build a complete first HTML5 document and understand the difference between a tag, an element and an attribute.",
        "duration": "3 hours",
        "sections": [
          {
            "heading": "What is an HTML tag?",
            "text": "A tag is a label written inside angle brackets. For example, <p> is an opening paragraph tag and </p> is a closing paragraph tag. Most HTML elements have an opening tag, content and a closing tag. Some elements, such as img and br, are void elements and do not wrap content."
          },
          {
            "heading": "Tag, element and attribute are not the same",
            "points": [
              "Tag: the markup label, such as <h1> or </h1>.",
              "Element: the complete item, such as <h1>My heading</h1>.",
              "Attribute: extra information written inside an opening tag, such as lang=\"en\" or href=\"about.html\".",
              "Attributes usually appear as name=\"value\" pairs."
            ]
          },
          {
            "heading": "Understand the HTML5 document",
            "text": "<!DOCTYPE html> tells the browser to use modern standards mode. The html element wraps the document. The head contains information about the page, such as its title and character encoding. The body contains the content that visitors see."
          },
          {
            "heading": "Important parts explained",
            "points": [
              "<html lang=\"en\"> starts the HTML document and identifies its language.",
              "<head> contains metadata, the title and links to CSS files.",
              "<meta charset=\"UTF-8\"> helps the browser display letters and symbols correctly.",
              "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"> helps the page fit mobile screens.",
              "<title>My First Page</title> sets the browser-tab title.",
              "<body> contains visible headings, paragraphs, images, links and other content."
            ]
          },
          {
            "heading": "Indentation and nesting",
            "text": "Nesting means placing one element inside another. Indentation is the spaces used to show that relationship. Good indentation makes code easier to read and helps you notice missing or misplaced closing tags."
          }
        ],
        "vocabulary": [
          [
            "Tag",
            "A markup label inside angle brackets."
          ],
          [
            "Element",
            "The complete HTML item, including its content where applicable."
          ],
          [
            "Attribute",
            "Extra information added to an opening tag."
          ],
          [
            "Metadata",
            "Information about the page rather than its main visible content."
          ],
          [
            "Nesting",
            "Placing one element inside another."
          ]
        ],
        "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Hello, world!</h1>\n  <p>I have created my first HTML5 page.</p>\n</body>\n</html>",
        "activity": "Create a folder called web-design-1. Inside it create index.html. Type the complete structure yourself, change the title and heading to your own words, save it, and open it in the browser.",
        "challenge": "Point to the doctype, html, head, title and body parts in your file. Then explain the difference between a tag, an element and an attribute.",
        "tutorTip": "Have the learner type the template rather than paste it. Ask them to predict what appears in the browser tab and what appears in the page itself.",
        "core": [
          [
            "Which declaration tells the browser to use modern HTML standards mode?",
            [
              "<!DOCTYPE html>",
              "<html5>",
              "<modern>"
            ],
            "The HTML5 doctype is written as <!DOCTYPE html>."
          ],
          [
            "Where does the visible page content normally go?",
            [
              "Inside <body>",
              "Inside <head> only",
              "Inside <title>"
            ],
            "The body contains the content shown in the browser page."
          ],
          [
            "In <p class=\"intro\">Hello</p>, what is class=\"intro\"?",
            [
              "An attribute",
              "A closing tag",
              "The browser name"
            ],
            "class is an attribute that gives the element a class value."
          ]
        ]
      },
      {
        "id": "web-03",
        "week": 1,
        "title": "Headings, text and lists",
        "summary": "Use HTML elements to organise words and information into a clear, readable page.",
        "duration": "3 hours",
        "sections": [
          {
            "heading": "Headings create an outline",
            "text": "HTML provides six heading levels: h1 through h6. Use h1 for the main topic of the page, then h2 for major sections and h3 for smaller sections inside them. Choose headings because of their meaning and order, not just because one looks bigger."
          },
          {
            "heading": "Paragraphs and text meaning",
            "points": [
              "<p> represents a paragraph.",
              "<strong> marks content with strong importance.",
              "<em> adds emphasis to a word or phrase.",
              "<br> creates a line break, but it should not be used to create large gaps between paragraphs.",
              "<hr> represents a thematic break between parts of the content."
            ]
          },
          {
            "heading": "Ordered and unordered lists",
            "text": "Use <ul> when the order of items is not important, such as a list of hobbies. Use <ol> when the order matters, such as instructions or steps. Each item belongs inside an <li> element."
          },
          {
            "heading": "Write meaningful HTML",
            "text": "A heading should describe the section that follows. Paragraphs should contain complete thoughts. Use strong and em when their meaning is appropriate. Avoid choosing tags only because their default appearance looks attractive; CSS is responsible for visual styling."
          },
          {
            "heading": "A simple content plan",
            "points": [
              "Start with one clear h1 heading.",
              "Divide the page into meaningful h2 sections.",
              "Write short paragraphs under each section.",
              "Use lists when information is easier to scan as separate items.",
              "Preview the page and check that the order makes sense."
            ]
          }
        ],
        "vocabulary": [
          [
            "Heading",
            "A label that introduces a page or section."
          ],
          [
            "Paragraph",
            "A block of related sentences."
          ],
          [
            "Ordered list",
            "A list where sequence matters."
          ],
          [
            "Unordered list",
            "A list where sequence does not matter."
          ],
          [
            "List item",
            "One entry inside an ordered or unordered list."
          ]
        ],
        "code": "<h1>About Me</h1>\n<p>My name is Alex and I am learning web design.</p>\n<h2>My Interests</h2>\n<ul>\n  <li>Music</li>\n  <li>Football</li>\n  <li>Technology</li>\n</ul>\n<h2>My Study Routine</h2>\n<ol>\n  <li>Read the notes</li>\n  <li>Practise</li>\n  <li>Review my work</li>\n</ol>",
        "activity": "Build an About Me page with one h1, at least two h2 headings, two paragraphs, one unordered list and one ordered list.",
        "challenge": "Rearrange your headings so the page has a logical outline. Explain why using five h1 headings is usually not a good content structure.",
        "tutorTip": "Ask the learner to create the content in a notebook first. Then decide whether each part should be a heading, paragraph or list before writing the tags.",
        "core": [
          [
            "Which heading level is normally used for the main page topic?",
            [
              "<h1>",
              "<h6>",
              "<p>"
            ],
            "h1 is the top-level heading."
          ],
          [
            "Which list is best for a set of steps that must be followed in order?",
            [
              "<ol>",
              "<ul>",
              "<p>"
            ],
            "An ordered list communicates a sequence."
          ],
          [
            "Which element marks strong importance?",
            [
              "<strong>",
              "<br>",
              "<small>"
            ],
            "The strong element marks content with strong importance."
          ]
        ]
      },
      {
        "id": "web-04",
        "week": 2,
        "title": "Links and images",
        "summary": "Connect pages together and add images using correct paths and meaningful alternative text.",
        "duration": "3 hours",
        "sections": [
          {
            "heading": "Hyperlinks connect pages",
            "text": "The anchor element <a> creates a hyperlink. Its href attribute gives the destination. A link can point to another file in your project, a section on the same page, or a website on the internet."
          },
          {
            "heading": "Relative and absolute paths",
            "points": [
              "A relative path points to a file using its location inside your project, for example about.html or images/profile.jpg.",
              "An absolute URL includes the full web address, for example https://example.com.",
              "File and folder names must match exactly, including spelling and extensions.",
              "Keep related images inside an images folder so your project stays organised."
            ]
          },
          {
            "heading": "Add an image",
            "text": "The img element displays an image. The src attribute tells the browser where the file is. The alt attribute provides a text description for people using screen readers and for situations where an image cannot load. Most img elements do not have a closing tag."
          },
          {
            "heading": "Make links and images useful",
            "points": [
              "Use link text that describes its destination.",
              "Write short, meaningful alt text for informative images.",
              "Use alt=\"\" for purely decorative images when appropriate.",
              "Do not use an image as a substitute for important text.",
              "Check every file path in the browser."
            ]
          },
          {
            "heading": "Organise a small website",
            "text": "A simple project might contain index.html, about.html, contact.html, a styles folder and an images folder. Consistent file names reduce broken links and missing images."
          }
        ],
        "vocabulary": [
          [
            "Hyperlink",
            "A clickable connection to another page or resource."
          ],
          [
            "href",
            "The attribute that stores a link destination."
          ],
          [
            "src",
            "The attribute that identifies an image source."
          ],
          [
            "alt text",
            "A text alternative describing an image."
          ],
          [
            "Relative path",
            "A file location described from the current project/page."
          ]
        ],
        "code": "<nav>\n  <a href=\"index.html\">Home</a>\n  <a href=\"about.html\">About</a>\n</nav>\n\n<img src=\"images/school.jpg\" alt=\"Students working in a computer lab\">",
        "activity": "Create index.html and about.html. Link them using navigation. Create an images folder, add a suitable image and display it with descriptive alt text.",
        "challenge": "Move one image into a subfolder and update its src path. Explain why the image stops appearing when the path is incorrect.",
        "tutorTip": "Demonstrate a broken path intentionally. Let the learner repair it by comparing the folder structure with the src value.",
        "core": [
          [
            "Which attribute tells an anchor where to go?",
            [
              "href",
              "src",
              "alt"
            ],
            "href contains the link destination."
          ],
          [
            "Which attribute points to the image file?",
            [
              "src",
              "target",
              "title"
            ],
            "src identifies the image source."
          ],
          [
            "Why is alt text important?",
            [
              "It describes the image when it cannot be seen or loaded",
              "It changes the image colour",
              "It makes the file larger"
            ],
            "Alt text provides a text alternative for an image."
          ]
        ]
      },
      {
        "id": "web-05",
        "week": 2,
        "title": "Tables and forms",
        "summary": "Display information in rows and columns, then collect simple information with form controls.",
        "duration": "3 hours",
        "sections": [
          {
            "heading": "Tables are for tabular information",
            "text": "A table is useful when information belongs in rows and columns, such as a timetable or score sheet. Do not use tables to position every part of a website; CSS layout tools are better for that."
          },
          {
            "heading": "Table elements",
            "points": [
              "<table> contains the table.",
              "<caption> gives the table a description.",
              "<tr> creates a row.",
              "<th> identifies a header cell.",
              "<td> holds ordinary data.",
              "Use thead and tbody to group header and body rows when useful."
            ]
          },
          {
            "heading": "Forms collect user input",
            "text": "A form contains controls such as text inputs, email inputs, checkboxes, radio buttons and buttons. The label element should clearly identify each control. A placeholder is a hint, not a replacement for a label."
          },
          {
            "heading": "Basic form attributes",
            "points": [
              "type=\"text\" creates a text input.",
              "type=\"email\" provides an email-oriented input.",
              "name identifies a field when form data is handled.",
              "required asks the browser to require a value before submission.",
              "A button with type=\"submit\" submits the form."
            ]
          },
          {
            "heading": "Accessibility and clarity",
            "text": "Keep table headings descriptive. Give every form input a visible label. Use the correct input type and write instructions in plain language so users know what information to enter."
          }
        ],
        "vocabulary": [
          [
            "Table row",
            "A horizontal group of table cells."
          ],
          [
            "Header cell",
            "A cell that labels a row or column."
          ],
          [
            "Form",
            "A group of controls used to collect information."
          ],
          [
            "Label",
            "Text that identifies a form control."
          ],
          [
            "Required",
            "A value that must be provided before submission."
          ]
        ],
        "code": "<table>\n  <caption>My Weekly Timetable</caption>\n  <tr><th>Day</th><th>Subject</th></tr>\n  <tr><td>Monday</td><td>Computer Studies</td></tr>\n</table>\n\n<form>\n  <label for=\"name\">Your name</label>\n  <input id=\"name\" name=\"name\" type=\"text\" required>\n  <button type=\"submit\">Send</button>\n</form>",
        "activity": "Create a weekly timetable with a caption, a heading row and at least five data rows. Below it, create a small form with a labelled name field and a submit button.",
        "challenge": "Explain the difference between a table heading cell and a normal data cell. Then explain why every input needs a label.",
        "tutorTip": "Keep the form local and simple. Explain that HTML can collect input controls, but saving or sending data to a server is a separate topic outside this course.",
        "core": [
          [
            "Which element creates a table row?",
            [
              "<tr>",
              "<td>",
              "<th>"
            ],
            "tr represents a table row."
          ],
          [
            "Which element labels a form control?",
            [
              "<label>",
              "<caption>",
              "<footer>"
            ],
            "A label tells the user what information belongs in a control."
          ],
          [
            "What does the required attribute do?",
            [
              "Requires a value before the form can submit",
              "Changes the background",
              "Creates a new page"
            ],
            "required asks the browser to check that the field has a value."
          ]
        ]
      },
      {
        "id": "web-06",
        "week": 2,
        "title": "Build a complete page",
        "summary": "Bring HTML5 elements together and practise checking a page before moving to CSS.",
        "duration": "3 hours",
        "sections": [
          {
            "heading": "Review the HTML structure",
            "text": "A page should start with the HTML5 doctype, contain an html element, include useful metadata in head, and place visible content inside body. A descriptive title helps identify the page in the browser tab."
          },
          {
            "heading": "Use meaningful elements",
            "points": [
              "Choose headings to organise the content.",
              "Use paragraphs for related sentences.",
              "Use lists when information is easier to scan as separate items.",
              "Use anchors for navigation.",
              "Use images with appropriate alt text.",
              "Use tables only when information is naturally tabular."
            ]
          },
          {
            "heading": "Keep a sensible file structure",
            "text": "Keep the main page at the project root. Use folders such as images for pictures and css for stylesheets. Use simple file names without unnecessary spaces so paths are easier to type."
          },
          {
            "heading": "Test before styling",
            "points": [
              "Check the browser title.",
              "Check that the heading order makes sense.",
              "Click each link.",
              "Confirm that all images load.",
              "Look for missing text or unclosed elements.",
              "Refresh the browser after saving changes."
            ]
          },
          {
            "heading": "Why semantic structure matters",
            "text": "Good HTML communicates meaning. It helps people understand the page, supports assistive technology and gives CSS and JavaScript a useful structure to work with."
          }
        ],
        "vocabulary": [
          [
            "Semantic structure",
            "HTML organised around the meaning of each part."
          ],
          [
            "Validation",
            "Checking whether code follows expected syntax and rules."
          ],
          [
            "Project root",
            "The main folder containing the website project."
          ],
          [
            "Browser preview",
            "The page as displayed by a web browser."
          ]
        ],
        "code": "<header><h1>My Learning Page</h1></header>\n<nav><a href=\"index.html\">Home</a></nav>\n<main>\n  <section>\n    <h2>About Me</h2>\n    <p>I am learning HTML5.</p>\n  </section>\n</main>\n<footer>Created by me</footer>",
        "activity": "Create one mini page that contains a header, navigation, main content, two sections and a footer. Include a paragraph, list, link and image.",
        "challenge": "Ask another person to use your page. Watch whether they can find the information they need without you explaining where everything is.",
        "tutorTip": "Use this session as an HTML checkpoint. Do not move to CSS until the learner can create and explain a basic document without copying a template blindly.",
        "core": [
          [
            "What should usually contain the main visible content?",
            [
              "<main>",
              "<head>",
              "<title>"
            ],
            "main identifies the main content area."
          ],
          [
            "What should you test after adding a link?",
            [
              "Whether it opens the correct destination",
              "Whether the keyboard lights up",
              "Whether the image changes colour"
            ],
            "Every link should be checked in the browser."
          ],
          [
            "Why organise images in a folder?",
            [
              "To make file paths easier to manage",
              "To turn images into HTML",
              "To remove the need for alt text"
            ],
            "A consistent folder structure makes projects easier to maintain."
          ]
        ]
      },
      {
        "id": "web-07",
        "week": 3,
        "title": "What CSS does",
        "summary": "Learn what CSS does, how a CSS rule is written, and the difference between inline, internal and external CSS.",
        "duration": "3 hours",
        "sections": [
          {
            "heading": "What is CSS?",
            "text": "CSS means Cascading Style Sheets. HTML describes what content is on the page and what that content means. CSS describes how that content should look: its colours, fonts, spacing, borders and layout. CSS does not replace HTML; it works with it."
          },
          {
            "heading": "Anatomy of a CSS rule",
            "text": "A CSS rule has a selector followed by a declaration block. Inside the braces are declarations. Each declaration has a property and a value. For example, h1 { color: blue; } selects h1 elements and sets their text colour to blue."
          },
          {
            "heading": "Inline CSS",
            "text": "Inline CSS is written directly inside an HTML opening tag using the style attribute. Example: <p style=\"color: blue;\">Hello</p>. It affects that one element. It can be useful for a tiny demonstration, but it becomes hard to manage when many elements need the same style."
          },
          {
            "heading": "Internal CSS",
            "text": "Internal CSS is written inside a <style> element, usually in the head of one HTML page. It can style many elements on that page. It is useful for a one-page experiment, but the same rules are not automatically shared with other pages."
          },
          {
            "heading": "External CSS",
            "text": "External CSS is written in a separate .css file and connected with a link element in the HTML head. Example: <link rel=\"stylesheet\" href=\"css/styles.css\">. It is normally the best method for a multi-page website because several pages can share one stylesheet."
          },
          {
            "heading": "Which method should you use?",
            "points": [
              "Inline: one element, quick demonstration, not ideal for a full design.",
              "Internal: one page, useful while learning or testing.",
              "External: multiple pages, reusable rules and easier maintenance.",
              "A good project usually keeps content in HTML and design rules in an external CSS file."
            ]
          }
        ],
        "vocabulary": [
          [
            "CSS",
            "Cascading Style Sheets; controls how HTML is presented."
          ],
          [
            "Selector",
            "The part of a CSS rule that targets elements."
          ],
          [
            "Property",
            "The aspect you want to change, such as color."
          ],
          [
            "Value",
            "The setting given to a property, such as blue."
          ],
          [
            "Declaration",
            "A property and value written together."
          ],
          [
            "Inline CSS",
            "CSS written in an element’s style attribute."
          ],
          [
            "Internal CSS",
            "CSS written in a style element on the page."
          ],
          [
            "External CSS",
            "CSS stored in a separate .css file."
          ]
        ],
        "code": "<!-- 1. INLINE CSS -->\n<p style=\"color: blue;\">One styled paragraph</p>\n\n<!-- 2. INTERNAL CSS (inside <head>) -->\n<style>\n  p { color: green; }\n</style>\n\n<!-- 3. EXTERNAL CSS (inside <head>) -->\n<link rel=\"stylesheet\" href=\"css/styles.css\">\n\n/* css/styles.css */\nbody { font-family: Arial, sans-serif; }\nh1 { color: navy; }",
        "activity": "Create three tiny versions of a page: one using inline CSS, one using internal CSS and one using an external stylesheet. Change the paragraph colour in each. Compare how the code is organised.",
        "challenge": "You have five pages that must share the same heading style. Which CSS method would you choose and why?",
        "tutorTip": "Spend time writing each method separately and physically showing where the code lives. Ask the student to identify selector, property and value in every example.",
        "core": [
          [
            "What does CSS stand for?",
            [
              "Cascading Style Sheets",
              "Computer Structure Syntax",
              "Creative Site Setup"
            ],
            "CSS means Cascading Style Sheets."
          ],
          [
            "Which CSS method uses the style attribute inside an HTML tag?",
            [
              "Inline",
              "External",
              "Internal"
            ],
            "Inline CSS is written directly on an HTML element."
          ],
          [
            "Which method is normally best when several pages share the same design?",
            [
              "External CSS",
              "Inline CSS on every element",
              "No CSS"
            ],
            "An external stylesheet can be linked from many pages."
          ]
        ]
      },
      {
        "id": "web-08",
        "week": 3,
        "title": "Selectors, colour and text",
        "summary": "Target HTML elements and style them with colours, typography and backgrounds.",
        "duration": "3 hours",
        "sections": [
          {
            "heading": "Selectors target elements",
            "text": "A selector tells the browser which HTML elements should receive a CSS rule. A type selector such as p targets every paragraph. A class selector starts with a dot, such as .card. An ID selector starts with #, such as #welcome."
          },
          {
            "heading": "Classes and IDs",
            "points": [
              "A class can be reused on many elements. Example: class=\"card\".",
              "An ID should identify one unique element on a page. Example: id=\"welcome\".",
              "In CSS, .card selects the class and #welcome selects the ID.",
              "Use meaningful names such as .profile-card rather than .blue-box when the purpose is more important than the colour."
            ]
          },
          {
            "heading": "Colour and backgrounds",
            "text": "The color property controls text colour. background-color controls the background fill. Colours can be written as names, hexadecimal values such as #2563eb, or RGB values. Keep enough contrast between text and its background."
          },
          {
            "heading": "Typography properties",
            "points": [
              "font-family selects a typeface.",
              "font-size controls text size.",
              "font-weight controls thickness, such as 400 or 700.",
              "text-align controls horizontal text alignment.",
              "line-height controls the space between lines."
            ]
          },
          {
            "heading": "Borders and readable design",
            "text": "The border property draws an outline around an element. You can set its width, style and colour. Use a small, consistent set of colours and font sizes. The purpose of styling is to make information clearer, not to decorate every part differently."
          }
        ],
        "vocabulary": [
          [
            "Type selector",
            "A selector such as p that targets an element type."
          ],
          [
            "Class selector",
            "A reusable selector beginning with a dot."
          ],
          [
            "ID selector",
            "A unique identifier selector beginning with #."
          ],
          [
            "Contrast",
            "The difference between foreground and background that helps text stand out."
          ],
          [
            "Typography",
            "The way text is styled and arranged."
          ]
        ],
        "code": "/* styles.css */\nbody {\n  font-family: Arial, sans-serif;\n  color: #1e293b;\n  background-color: #f8fafc;\n}\n.card {\n  background-color: white;\n  border: 1px solid #cbd5e1;\n}\n#welcome { color: #2563eb; }",
        "activity": "Create a page with a heading, paragraph and two cards. Give both cards the same class, then use an ID for the main heading. Style the body, text, backgrounds and borders with an external CSS file.",
        "challenge": "Change the background and text colours so the content remains easy to read. Explain why a pale grey text on a white background is difficult to read.",
        "tutorTip": "Ask the student to predict which elements a selector will affect before refreshing the browser. Reinforce the dot for class and hash for ID.",
        "core": [
          [
            "Which CSS selector targets elements with class=\"card\"?",
            [
              ".card",
              "#card",
              "card()"
            ],
            "A class selector begins with a dot."
          ],
          [
            "Which property changes text colour?",
            [
              "color",
              "background-color",
              "font-family"
            ],
            "color sets the text foreground colour."
          ],
          [
            "Which property chooses the typeface?",
            [
              "font-family",
              "border",
              "text-align"
            ],
            "font-family selects the font used for text."
          ]
        ]
      },
      {
        "id": "web-09",
        "week": 3,
        "title": "Boxes, spacing and layout",
        "summary": "Understand content, padding, border and margin, then arrange simple page sections with CSS.",
        "duration": "3 hours",
        "sections": [
          {
            "heading": "Every element behaves like a box",
            "text": "The CSS box model describes how space is calculated around an element. From the inside out it has content, padding, border and margin. Understanding these parts helps you control why a card looks too wide or why two sections are too close together."
          },
          {
            "heading": "Padding and margin are different",
            "points": [
              "Content is the text, image or other material inside the element.",
              "Padding is space between the content and the border.",
              "Border surrounds the padding and content.",
              "Margin is outside the border and creates space between elements."
            ]
          },
          {
            "heading": "Width and box-sizing",
            "text": "width sets an element’s width. Without border-box sizing, padding and border can add to the declared width. The common rule box-sizing: border-box makes the declared width include content, padding and border, which is often easier to reason about."
          },
          {
            "heading": "Basic layout with Flexbox",
            "text": "Flexbox helps arrange items in a row or column. Set display: flex on a parent. Use gap to create space between children, justify-content to distribute them along the main axis, and align-items to line them up across the other axis."
          },
          {
            "heading": "Make a page fit different screens",
            "text": "A fixed width can cause horizontal scrolling on a phone. Use flexible widths such as width: 90%, max-width for a readable maximum, and a media query when the layout needs to change at a smaller screen size."
          }
        ],
        "vocabulary": [
          [
            "Box model",
            "The content, padding, border and margin layers."
          ],
          [
            "Padding",
            "Space inside the border."
          ],
          [
            "Margin",
            "Space outside the border."
          ],
          [
            "Flexbox",
            "A CSS layout method for arranging items in one direction."
          ],
          [
            "Media query",
            "A CSS condition that applies rules at chosen screen sizes."
          ]
        ],
        "code": "* { box-sizing: border-box; }\n.container { width: 90%; max-width: 900px; margin: 0 auto; }\n.cards { display: flex; gap: 16px; }\n.card { padding: 18px; border: 1px solid #cbd5e1; margin-bottom: 16px; }\n@media (max-width: 600px) {\n  .cards { flex-direction: column; }\n}",
        "activity": "Create a centred container with two cards. Apply padding inside each card, margin below each card and gap between cards. Resize the browser to see whether the content still fits.",
        "challenge": "A box is touching the text inside it. Which property adds space inside the border? A second box is too close to it. Which property could add space outside?",
        "tutorTip": "Use a real box or book to demonstrate the box model. Let the learner draw content, padding, border and margin as four layers before writing CSS.",
        "core": [
          [
            "Which box-model layer is immediately outside the content?",
            [
              "Padding",
              "Margin",
              "Viewport"
            ],
            "Padding sits between content and border."
          ],
          [
            "Which property creates space outside an element border?",
            [
              "margin",
              "padding",
              "font-weight"
            ],
            "Margin adds space outside the border."
          ],
          [
            "Which CSS layout method helps arrange items in a row or column?",
            [
              "Flexbox",
              "alt text",
              "HTML title"
            ],
            "Flexbox arranges child items along a main axis."
          ]
        ]
      },
      {
        "id": "web-10",
        "week": 4,
        "title": "JavaScript from zero",
        "summary": "Start JavaScript from the beginning. Learn why it is used, how the browser runs it, and how to connect a script to an HTML page.",
        "duration": "3 hours",
        "sections": [
          {
            "heading": "What is JavaScript?",
            "text": "JavaScript is a programming language used in web browsers to make pages respond to people. It can show messages, react to button clicks, check input, update text and change parts of a page. HTML gives structure, CSS gives appearance and JavaScript adds behaviour."
          },
          {
            "heading": "HTML, CSS and JavaScript work together",
            "points": [
              "HTML creates the button or heading.",
              "CSS styles the button or heading.",
              "JavaScript tells the browser what should happen when the button is clicked.",
              "JavaScript is not the same thing as Java; they are different languages."
            ]
          },
          {
            "heading": "Add JavaScript to HTML",
            "text": "You can write a small script inside a <script> element. For a larger project, save code in a separate .js file and connect it using <script src=\"js/script.js\" defer></script>. The defer attribute asks the browser to run the external script after the HTML has been parsed."
          },
          {
            "heading": "See output while learning",
            "points": [
              "console.log(\"Hello\") writes a message to the browser developer console.",
              "alert(\"Hello\") shows a simple message dialog.",
              "The console is useful for checking values and finding mistakes.",
              "Use the browser developer tools Console tab to view messages and errors."
            ]
          },
          {
            "heading": "JavaScript statements",
            "text": "A statement is an instruction for the browser to execute. Many statements are written one per line. JavaScript is case-sensitive, so message, Message and MESSAGE are different names. Braces, brackets, quotation marks and parentheses must be paired correctly."
          }
        ],
        "vocabulary": [
          [
            "JavaScript",
            "A programming language that adds behaviour to web pages."
          ],
          [
            "Script",
            "A file or block of code that the browser can run."
          ],
          [
            "Statement",
            "An instruction in a program."
          ],
          [
            "Console",
            "A browser developer-tools panel for messages and errors."
          ],
          [
            "defer",
            "A script attribute that delays execution until HTML parsing is complete."
          ]
        ],
        "code": "<!-- In index.html, near the end of body -->\n<script src=\"js/script.js\" defer></script>\n\n// In js/script.js\nconsole.log(\"My first JavaScript message\");\nalert(\"Welcome to my website!\");",
        "activity": "Create a js folder and a file named script.js. Connect it to index.html using a script element with src and defer. Write console.log(\"I am learning JavaScript\") and view it in the browser Console.",
        "challenge": "Explain what HTML, CSS and JavaScript each do. Then deliberately misspell console.log and observe the error in Developer Tools.",
        "tutorTip": "Do not introduce frameworks or build tools. Open DevTools with F12 and show the Console. Explain that JavaScript is a programming language and HTML is a markup language.",
        "core": [
          [
            "What is JavaScript mainly used for on a web page?",
            [
              "Adding behaviour and interactivity",
              "Replacing the monitor",
              "Naming image files only"
            ],
            "JavaScript makes pages respond to actions and update content."
          ],
          [
            "Which command writes a message to the browser console?",
            [
              "console.log()",
              "<console>",
              "style.log()"
            ],
            "console.log is a common way to display a value in the developer console."
          ],
          [
            "What does the defer attribute do on an external script?",
            [
              "Waits until HTML parsing is complete before running the script",
              "Changes the page colour",
              "Turns JavaScript into CSS"
            ],
            "defer lets the browser parse the HTML before running the script."
          ]
        ]
      },
      {
        "id": "web-11",
        "week": 4,
        "title": "Variables and decisions",
        "summary": "Store information in variables, work with simple values and use conditions to make decisions.",
        "duration": "3 hours",
        "sections": [
          {
            "heading": "What is a variable?",
            "text": "A variable is a named place where a program can refer to a value. Use const when the variable should not be reassigned, and let when its value needs to change. Choose clear names such as studentName or totalScore."
          },
          {
            "heading": "Common value types",
            "points": [
              "String: text written inside quotation marks, such as \"Mitchelle\".",
              "Number: a numeric value such as 12 or 3.5.",
              "Boolean: either true or false.",
              "Undefined: a variable that has been declared but has not been given a value."
            ]
          },
          {
            "heading": "Operators",
            "text": "Operators work with values. The + operator can add numbers or join text. -, * and / perform arithmetic. Comparison operators such as ===, > and < compare values and produce a Boolean result."
          },
          {
            "heading": "Make a decision with if and else",
            "text": "An if statement runs code when a condition is true. An else block can run when the condition is false. The condition is usually written inside parentheses, and the code for each branch is written inside braces."
          },
          {
            "heading": "Functions are reusable instructions",
            "text": "A function is a named block of code that can be called when needed. Functions help organise repeated tasks. For this first month, focus on reading a simple function, calling it and understanding its purpose rather than memorising advanced syntax."
          }
        ],
        "vocabulary": [
          [
            "Variable",
            "A named reference to a value."
          ],
          [
            "const",
            "Declares a variable that cannot be reassigned."
          ],
          [
            "let",
            "Declares a variable that can be reassigned."
          ],
          [
            "String",
            "A text value."
          ],
          [
            "Boolean",
            "A true or false value."
          ],
          [
            "Condition",
            "An expression that can be true or false."
          ],
          [
            "Function",
            "A reusable block of instructions."
          ]
        ],
        "code": "const studentName = \"Aminata\";\nlet score = 7;\nconst passed = score >= 5;\n\nif (passed) {\n  console.log(studentName + \" passed!\");\n} else {\n  console.log(\"Keep practising.\");\n}",
        "activity": "Create three variables: your name, your age and whether you enjoy coding (true or false). Print each value in the console. Then write an if/else statement that checks whether a score is at least 50.",
        "challenge": "Change the score several times and predict which message will appear before running the code.",
        "tutorTip": "Teach one new idea at a time. Use real-life examples: a name is text, age is a number and “is the test complete?” is true or false. Explain === as a comparison rather than introducing coercion details.",
        "core": [
          [
            "Which keyword is used for a variable whose value should not be reassigned?",
            [
              "const",
              "style",
              "href"
            ],
            "const declares a binding that cannot be reassigned."
          ],
          [
            "Which of these is a Boolean value?",
            [
              "true",
              "\"hello\"",
              "17"
            ],
            "A Boolean can be true or false."
          ],
          [
            "What does an if statement do?",
            [
              "Runs code based on a condition",
              "Changes an HTML tag into a picture",
              "Creates a folder"
            ],
            "if runs a block when its condition evaluates to true."
          ]
        ]
      },
      {
        "id": "web-12",
        "week": 4,
        "title": "Make a page respond",
        "summary": "Connect JavaScript to HTML elements, respond to a click and build a small interactive personal page using all three web technologies.",
        "duration": "3 hours",
        "sections": [
          {
            "heading": "What is the DOM?",
            "text": "DOM means Document Object Model. When a browser reads HTML, it creates a structured representation of the page. JavaScript can use the DOM to find elements and change their text, attributes or classes."
          },
          {
            "heading": "Select an element",
            "text": "document.querySelector(\"#welcome\") finds the first element that matches the CSS selector. You can select by tag, class or ID. The selector must match an element that actually exists in the page."
          },
          {
            "heading": "Listen for an event",
            "text": "An event is something that happens in the browser, such as a click, key press or form submission. addEventListener(\"click\", function) tells the browser to run a function when an element is clicked."
          },
          {
            "heading": "Change the page",
            "points": [
              "textContent changes the text inside an element.",
              "classList.add() adds a CSS class.",
              "classList.remove() removes a CSS class.",
              "classList.toggle() switches a class on or off.",
              "JavaScript can respond to an event and then update the DOM."
            ]
          },
          {
            "heading": "Bring the three technologies together",
            "points": [
              "HTML: create a heading, paragraph and button.",
              "CSS: style the page and button in an external stylesheet.",
              "JavaScript: select the button and paragraph, listen for a click, then change the paragraph text.",
              "Test the page in the browser and check the Console if something does not work."
            ]
          },
          {
            "heading": "Good beginner debugging habits",
            "text": "Check spelling and capital letters in element IDs and JavaScript names. Confirm that the script file path is correct. Open Developer Tools and read the first error message. Change one thing at a time so you can understand what fixed the problem."
          }
        ],
        "vocabulary": [
          [
            "DOM",
            "The browser’s structured representation of an HTML document."
          ],
          [
            "querySelector",
            "A method that finds an element using a CSS selector."
          ],
          [
            "Event",
            "Something that happens in the browser, such as a click."
          ],
          [
            "Event listener",
            "Code that waits for an event and responds to it."
          ],
          [
            "textContent",
            "A property used to read or change an element’s text."
          ]
        ],
        "code": "<!-- index.html -->\n<h1 id=\"welcome\">Welcome!</h1>\n<p id=\"message\">Press the button to change this message.</p>\n<button id=\"change-message\">Click me</button>\n<script src=\"js/script.js\" defer></script>\n\n// js/script.js\nconst button = document.querySelector(\"#change-message\");\nconst message = document.querySelector(\"#message\");\nbutton.addEventListener(\"click\", function () {\n  message.textContent = \"You made the page interactive!\";\n});",
        "activity": "Build a small personal page with a heading, an About Me section, a favourite-subject list and one button. Style it with an external CSS file. Use JavaScript so the button changes a message or reveals a short fun fact.",
        "challenge": "Demonstrate your project and explain one thing HTML does, one thing CSS does and one thing JavaScript does. Then fix one small bug without copying someone else’s solution.",
        "tutorTip": "Treat this as a foundation project, not a speed test. The learner should be able to point to the HTML, CSS and JavaScript files and explain how they connect.",
        "core": [
          [
            "What does DOM stand for?",
            [
              "Document Object Model",
              "Digital Output Mode",
              "Design Order Method"
            ],
            "DOM stands for Document Object Model."
          ],
          [
            "Which method selects an element using a CSS selector?",
            [
              "document.querySelector()",
              "document.paint()",
              "style.find()"
            ],
            "querySelector finds an element using a selector."
          ],
          [
            "Which event is used when a user presses a button with a mouse or touch?",
            [
              "click",
              "colour",
              "border"
            ],
            "The click event occurs when a user activates an element."
          ]
        ]
      }
    ]
  },
  "computer": {
    "slug": "computer-skills",
    "title": "Computer Skills",
    "level": "JSS1",
    "description": "Confident typing, Word, Excel and PowerPoint.",
    "weeks": [
      {
        "title": "Computer confidence",
        "theme": "Know your computer, keyboard and files.",
        "lessonIds": [
          "pc-01",
          "pc-02",
          "pc-03"
        ]
      },
      {
        "title": "Microsoft Word",
        "theme": "Create and format clear school documents.",
        "lessonIds": [
          "pc-04",
          "pc-05",
          "pc-06"
        ]
      },
      {
        "title": "Microsoft Excel",
        "theme": "Enter information and use simple formulas.",
        "lessonIds": [
          "pc-07",
          "pc-08",
          "pc-09"
        ]
      },
      {
        "title": "PowerPoint & review",
        "theme": "Build a short presentation and show your skills.",
        "lessonIds": [
          "pc-10",
          "pc-11",
          "pc-12"
        ]
      }
    ],
    "lessons": [
      {
        "id": "pc-01",
        "week": 1,
        "title": "Meet the computer",
        "summary": "Identify the main parts of a computer and understand what each part does.",
        "duration": "3 hours",
        "sections": [
          {
            "heading": "What is a computer?",
            "text": "A computer is an electronic device that accepts information, processes it, stores it and produces results. We use computers to learn, communicate and create work."
          },
          {
            "heading": "Main hardware parts",
            "points": [
              "Monitor: displays pictures and information.",
              "Keyboard: lets you type letters, numbers and commands.",
              "Mouse: helps you point, click and select.",
              "System unit or laptop body: contains the main electronic parts."
            ]
          },
          {
            "heading": "Hardware and software",
            "text": "Hardware is the physical equipment you can touch. Software is the set of programs and instructions that tell the equipment what to do."
          },
          {
            "heading": "Safe computer habits",
            "points": [
              "Keep food and drinks away from equipment.",
              "Use clean, dry hands.",
              "Do not pull cables.",
              "Shut down properly when finished."
            ]
          },
          {
            "heading": "How the parts work together",
            "text": "A computer always follows the same path. You give it something, it works on it, then it shows you the result.",
            "points": [
              "Input: you type or click. The keyboard and mouse are input devices.",
              "Process: the processor inside the system unit does the work.",
              "Storage: the disk keeps your files, even when the power is off.",
              "Output: the monitor, speaker or printer gives you the result."
            ]
          },
          {
            "heading": "Using the mouse",
            "points": [
              "Click once to select something.",
              "Double-click to open an icon on the desktop.",
              "Right-click to see a menu of choices.",
              "Turn the wheel to scroll up and down a page."
            ]
          }
        ],
        "vocabulary": [],
        "activity": "Point to the monitor, keyboard, mouse and system unit. Practise a single click, double click, right click and scrolling.",
        "challenge": "Name two examples of hardware and two examples of software.",
        "tutorTip": "Let the learner touch each part and say its name before you say what it does. Unplug nothing while the computer is on. Double-clicking is the hardest skill here, so give it several minutes.",
        "core": [
          [
            "Which part displays information?",
            [
              "Monitor",
              "Keyboard",
              "Mouse"
            ],
            "The monitor displays visual output."
          ],
          [
            "What is software?",
            [
              "Programs and instructions",
              "A physical cable",
              "A desk"
            ],
            "Software tells the computer what tasks to perform."
          ],
          [
            "Which is a safe habit?",
            [
              "Keep food and drinks away",
              "Keep drinks beside the keyboard",
              "Pull a cable to unplug it"
            ],
            "Liquids and crumbs can damage equipment."
          ]
        ]
      },
      {
        "id": "pc-02",
        "week": 1,
        "title": "Keyboard and finger placement",
        "summary": "Learn comfortable posture, home-row position and which finger should reach each group of keys before trying to type quickly.",
        "duration": "3 hours",
        "sections": [
          {
            "heading": "Set up your sitting position",
            "text": "Sit back so your back is supported. Keep your shoulders relaxed, elbows close to your sides and feet resting comfortably. Keep the keyboard near enough that you do not have to reach forward. Your wrists should stay relaxed and roughly level with your forearms; do not press them hard into the desk."
          },
          {
            "heading": "Find the home row",
            "text": "The home row is the middle letter row. Place the left little finger on A, ring finger on S, middle finger on D and index finger on F. Place the right index finger on J, middle finger on K, ring finger on L and little finger on semicolon (;). Both thumbs rest lightly near the spacebar. The F and J keys usually have small raised bumps so you can find the home position without looking."
          },
          {
            "heading": "Which finger reaches which keys?",
            "points": [
              "Left little finger: Q, A, Z and the left Shift key.",
              "Left ring finger: W, S, X.",
              "Left middle finger: E, D, C.",
              "Left index finger: R, F, V, T, G, B.",
              "Right index finger: Y, H, N, U, J, M.",
              "Right middle finger: I, K and comma (,).",
              "Right ring finger: O, L and full stop/period (.).",
              "Right little finger: P, semicolon (;), slash (/), Enter and right Shift.",
              "Thumbs: use a thumb to press the spacebar comfortably."
            ]
          },
          {
            "heading": "How to move your fingers",
            "text": "Start with the fingers resting on A-S-D-F and J-K-L-;. To reach another key, move only the finger responsible for that key while the other fingers stay near home row. After pressing the key, return that finger to its home position. Do not stretch one finger across the whole keyboard."
          },
          {
            "heading": "Learn the keyboard in stages",
            "points": [
              "Stage 1: practise A S D F and J K L ; slowly.",
              "Stage 2: add the top row while using the assigned finger.",
              "Stage 3: add the bottom row.",
              "Stage 4: practise capitals with Shift and spaces with a thumb.",
              "Stage 5: practise short words, then sentences.",
              "First aim for correct fingers and accuracy. Speed develops through correct repetition."
            ]
          },
          {
            "heading": "Eyes and accuracy",
            "text": "Try to look at the screen rather than watching your hands. It is normal to look down at first, so do not feel discouraged. Slow down enough to use the correct finger. If you make a mistake, pause, find the home row again and continue."
          }
        ],
        "vocabulary": [
          [
            "Home row",
            "The middle row where your fingers return after reaching."
          ],
          [
            "Touch typing",
            "Typing by feel without looking at the keys all the time."
          ],
          [
            "Accuracy",
            "The percentage of characters typed correctly."
          ],
          [
            "WPM",
            "Words per minute, a common typing-speed measure."
          ],
          [
            "Home keys",
            "A, S, D, F, J, K, L and semicolon."
          ]
        ],
        "code": "LEFT HAND                         RIGHT HAND\nLittle  Ring  Middle  Index     Index  Middle  Ring  Little\n  A      S      D      F         J      K      L      ;\n\nF and J usually have small raised bumps.\nReturn each finger to its home key after reaching.",
        "activity": "Practise the home row for five minutes: asdf jkl; asdf jkl;. Then practise reaching to the top row and bottom row using the finger guide. Type slowly and ask the tutor to check your hand position.",
        "challenge": "Type the sequence “sad lad fall ask” using the correct fingers without racing. Then explain which finger pressed F and which finger pressed J.",
        "tutorTip": "Demonstrate hand position from beside the learner, not only from your own viewpoint. Ask her to place each finger on its home key, identify the F and J bumps, then practise one row at a time. Stop and correct awkward posture before building speed.",
        "core": [
          [
            "Which key removes the character before the cursor?",
            [
              "Backspace",
              "Shift",
              "Caps Lock"
            ],
            "Backspace removes the character to the left of the cursor."
          ],
          [
            "What should you focus on first?",
            [
              "Accuracy",
              "Speed only",
              "Typing with one finger"
            ],
            "Accuracy builds a reliable foundation for speed."
          ],
          [
            "Where do your fingers rest for home-row practice?",
            [
              "A-S-D-F and J-K-L-;",
              "Only the number row",
              "On the spacebar"
            ],
            "These are the common home-row positions."
          ]
        ]
      },
      {
        "id": "pc-03",
        "week": 1,
        "title": "Files, folders and Word",
        "summary": "Organise your work and create your first simple Word document.",
        "duration": "3 hours",
        "sections": [
          {
            "heading": "Files and folders",
            "text": "A file stores work such as a document or picture. A folder helps organise related files. Use names that explain what each file contains."
          },
          {
            "heading": "Open Microsoft Word",
            "points": [
              "Find Word from the Start menu or application list.",
              "Choose a blank document.",
              "Click the page and begin typing.",
              "Use Save As to choose a folder and file name."
            ]
          },
          {
            "heading": "Save your work",
            "text": "Use Ctrl + S regularly. Save your document in your own learning folder and use a name such as My-Introduction.docx."
          },
          {
            "heading": "Save and Save As are different",
            "text": "The first time you save, Word asks for a name and a place. That is Save As. After that, Ctrl + S saves the same file again without asking."
          },
          {
            "heading": "Find a file you have lost",
            "points": [
              "Open File Explorer and look in Documents first.",
              "Use the search box and type part of the file name.",
              "In Word, open File and look at the list of recent files."
            ]
          }
        ],
        "vocabulary": [],
        "activity": "Create a folder named My Computer Lessons. In Word, type a short introduction about yourself and save it in that folder.",
        "challenge": "Close Word, find your saved file and open it again.",
        "tutorTip": "Most beginners lose files because they never look at where they are saving. Ask “which folder?” every time she saves, until she starts saying it herself.",
        "core": [
          [
            "What is a folder used for?",
            [
              "Organising files",
              "Making the screen brighter",
              "Typing faster"
            ],
            "Folders keep related files organised."
          ],
          [
            "Which shortcut saves a document?",
            [
              "Ctrl + S",
              "Ctrl + P",
              "Ctrl + X"
            ],
            "Ctrl + S is the common Save shortcut."
          ],
          [
            "Which file name is clearest?",
            [
              "My-Introduction.docx",
              "New1",
              "asdf"
            ],
            "A descriptive name makes a file easier to identify."
          ]
        ]
      },
      {
        "id": "pc-04",
        "week": 2,
        "title": "Word: editing text",
        "summary": "Select, correct and rearrange text in a document.",
        "duration": "3 hours",
        "sections": [
          {
            "heading": "The insertion point",
            "text": "The blinking cursor shows where the next character will appear. Click where you want to make a change."
          },
          {
            "heading": "Select and edit",
            "points": [
              "Drag across text to select it.",
              "Ctrl + C copies selected text.",
              "Ctrl + X cuts selected text.",
              "Ctrl + V pastes copied or cut text.",
              "Ctrl + Z undoes the last action."
            ]
          },
          {
            "heading": "Proofread",
            "text": "Read your document again after editing. Check spelling, missing words, spacing and punctuation."
          },
          {
            "heading": "Select text quickly",
            "points": [
              "Double-click a word to select it.",
              "Click three times to select the whole paragraph.",
              "Press Ctrl + A to select everything.",
              "Hold Shift and press an arrow key to select letter by letter."
            ]
          },
          {
            "heading": "Backspace or Delete?",
            "text": "Backspace removes the letter before the cursor. Delete removes the letter after it. Choosing the right one saves you a lot of moving around."
          }
        ],
        "vocabulary": [],
        "activity": "Type a short paragraph about your favourite subject. Select one sentence, copy it and paste it at the end. Correct one intentional spelling error.",
        "challenge": "Use Undo and Redo, then explain what each action changes.",
        "tutorTip": "Teach one idea: select first, then act. Read the paragraph aloud together after editing, because the ear catches missing words that the eye skips.",
        "core": [
          [
            "Which shortcut copies selected text?",
            [
              "Ctrl + C",
              "Ctrl + V",
              "Ctrl + S"
            ],
            "Ctrl + C copies the selection."
          ],
          [
            "Which shortcut undoes an action?",
            [
              "Ctrl + Z",
              "Ctrl + P",
              "Ctrl + A"
            ],
            "Ctrl + Z reverses the last action."
          ],
          [
            "What should you do after editing?",
            [
              "Proofread",
              "Close without saving",
              "Delete the title"
            ],
            "Proofreading helps catch mistakes."
          ]
        ]
      },
      {
        "id": "pc-05",
        "week": 2,
        "title": "Word: formatting",
        "summary": "Make a school document clear and easy to read with basic formatting.",
        "duration": "3 hours",
        "sections": [
          {
            "heading": "Character formatting",
            "points": [
              "Bold makes selected text heavier.",
              "Italic slants selected text.",
              "Underline places a line below selected text.",
              "Font size changes how large the text appears."
            ]
          },
          {
            "heading": "Paragraph formatting",
            "points": [
              "Left align is common for normal paragraphs.",
              "Centre align is useful for a document title.",
              "Bullets show items without a required order.",
              "Numbering shows steps or an ordered list."
            ]
          },
          {
            "heading": "Keep it readable",
            "text": "Use a small number of font styles and sizes. Make headings stand out, but do not use too many colours or decorative effects."
          },
          {
            "heading": "Shortcuts worth knowing",
            "points": [
              "Ctrl + B makes text bold.",
              "Ctrl + I makes text italic.",
              "Ctrl + U underlines text.",
              "Ctrl + E centres a line. Ctrl + L moves it back to the left."
            ]
          },
          {
            "heading": "Use headings for headings",
            "text": "Word has ready-made styles such as Heading 1 and Heading 2. Use them for titles instead of only making the letters bigger. Your document stays consistent and Word can build a table of contents for you."
          }
        ],
        "vocabulary": [],
        "activity": "Format your introduction as a one-page school document. Add a centred title, readable paragraphs and a short bullet list.",
        "challenge": "Create a second version using a different heading style, but keep the page neat.",
        "tutorTip": "Show two versions of the same page, one plain and one with too many fonts and colours. Let the learner say which is easier to read and why, before touching any button.",
        "core": [
          [
            "Which tool makes text darker and heavier?",
            [
              "Bold",
              "Italic",
              "Underline"
            ],
            "Bold increases the visual weight of text."
          ],
          [
            "Which alignment is often used for a title?",
            [
              "Centre",
              "Justify every word",
              "Random"
            ],
            "Centre alignment can make a short title stand out."
          ],
          [
            "When should you use bullets?",
            [
              "For items without a required order",
              "For every sentence",
              "To change page margins"
            ],
            "Bullets are useful for unordered items."
          ]
        ]
      },
      {
        "id": "pc-06",
        "week": 2,
        "title": "Word: page layout and tables",
        "summary": "Adjust a page and use a simple table to organise information.",
        "duration": "3 hours",
        "sections": [
          {
            "heading": "Page layout",
            "text": "Page layout controls the way a document sits on the page. Margins create space around the content. Orientation can be portrait or landscape."
          },
          {
            "heading": "Headers and footers",
            "text": "A header appears near the top of pages and a footer appears near the bottom. They can hold useful information such as a document title or page number."
          },
          {
            "heading": "Tables",
            "text": "A table arranges information into rows and columns. Use clear headings and keep the table simple."
          },
          {
            "heading": "Add a table step by step",
            "points": [
              "Click where the table should go.",
              "Open Insert, then Table.",
              "Move across the squares to choose the columns and rows, then click.",
              "Press Tab to move to the next cell.",
              "Press Tab in the last cell to add a new row."
            ]
          },
          {
            "heading": "Portrait or landscape?",
            "text": "Letters and essays normally use portrait. A wide timetable or a certificate often fits better in landscape. Change it under Layout, then Orientation."
          }
        ],
        "vocabulary": [],
        "activity": "Create a school timetable in Word with columns for Day, Subject and Time. Adjust the page layout so the table fits neatly.",
        "challenge": "Add a header with the document title and a page number in the footer.",
        "tutorTip": "Draw the timetable on paper first and count the rows and columns. A table that is planned on paper is right the first time.",
        "core": [
          [
            "What is a page margin?",
            [
              "Space around page content",
              "A spelling tool",
              "A picture effect"
            ],
            "Margins create blank space around the document content."
          ],
          [
            "Which orientation is taller than it is wide?",
            [
              "Portrait",
              "Landscape",
              "Circular"
            ],
            "Portrait pages are taller than they are wide."
          ],
          [
            "What is a Word table used for?",
            [
              "Arranging data in rows and columns",
              "Changing the computer password",
              "Opening a browser"
            ],
            "Tables organise information into rows and columns."
          ]
        ]
      },
      {
        "id": "pc-07",
        "week": 3,
        "title": "Excel: meet the spreadsheet",
        "summary": "Understand workbooks, worksheets, cells, rows and columns.",
        "duration": "3 hours",
        "sections": [
          {
            "heading": "What is Excel?",
            "text": "Microsoft Excel is a spreadsheet program. It helps organise information, perform calculations and create charts."
          },
          {
            "heading": "Spreadsheet vocabulary",
            "points": [
              "A workbook is the Excel file.",
              "A worksheet is one sheet inside the workbook.",
              "Rows run horizontally and use numbers.",
              "Columns run vertically and use letters.",
              "A cell is one box where a row and column meet."
            ]
          },
          {
            "heading": "Cell addresses",
            "text": "A cell address combines a column letter and row number. For example, B3 means column B, row 3."
          },
          {
            "heading": "Move around the sheet",
            "points": [
              "Press Enter to go down one cell.",
              "Press Tab to go right one cell.",
              "Use the arrow keys to move in any direction.",
              "The Name Box, above column A, shows the address of the cell you are in."
            ]
          },
          {
            "heading": "Ranges",
            "text": "A range is a group of cells. Write the first cell, a colon, then the last cell. A2:A6 means every cell from A2 down to A6. You will use ranges in your formulas."
          }
        ],
        "vocabulary": [],
        "activity": "Create a workbook named Student-Records. Add column headings for Name, Subject and Score. Enter at least five sample records.",
        "challenge": "Find cell B3 and explain how its address is formed.",
        "tutorTip": "Play “find the cell”: call out addresses such as D4 and let her click them, then swap roles. Five minutes of this makes formulas much easier later.",
        "core": [
          [
            "What is one Excel file called?",
            [
              "Workbook",
              "Paragraph",
              "Slide"
            ],
            "An Excel file is a workbook."
          ],
          [
            "How are columns labelled?",
            [
              "Letters",
              "Only colours",
              "Roman numerals"
            ],
            "Columns use letters such as A, B and C."
          ],
          [
            "What is cell C4?",
            [
              "Column C, row 4",
              "Column 4, row C",
              "A worksheet name"
            ],
            "Cell addresses use the column letter followed by the row number."
          ]
        ]
      },
      {
        "id": "pc-08",
        "week": 3,
        "title": "Excel: entering data",
        "summary": "Enter accurate information and make a spreadsheet easier to read.",
        "duration": "3 hours",
        "sections": [
          {
            "heading": "Enter data",
            "text": "Select a cell, type information and press Enter. Use one row for each record and one column for each type of information."
          },
          {
            "heading": "Format a table",
            "points": [
              "Make heading cells bold.",
              "Adjust column widths so words are visible.",
              "Use borders sparingly to separate information.",
              "Keep numbers consistent, especially scores and dates."
            ]
          },
          {
            "heading": "Accuracy first",
            "text": "Check spelling, names and numbers before using formulas. A calculation can be correct even when the data entered is wrong."
          },
          {
            "heading": "When you see #####",
            "text": "The cell is fine. The column is only too narrow to show the number. Double-click the line between two column letters and Excel sets the width for you."
          },
          {
            "heading": "Sort without mixing up your data",
            "text": "Click inside the table, open Data, then choose Sort. Make sure the whole table is selected. If you sort only one column, the names and scores no longer match."
          }
        ],
        "vocabulary": [],
        "activity": "Format your Student-Records workbook. Make the headings bold, adjust the columns and apply a simple border to the table.",
        "challenge": "Sort the records by name or score if the version of Excel you use supports it.",
        "tutorTip": "Enter one wrong score on purpose, such as 540, and let the learner discover it. It teaches checking better than any rule.",
        "core": [
          [
            "What should each row usually represent?",
            [
              "One record",
              "A font colour",
              "A whole workbook"
            ],
            "Each row usually contains one record."
          ],
          [
            "Why adjust column width?",
            [
              "So information is visible",
              "To delete a worksheet",
              "To change the keyboard"
            ],
            "Column width helps show the full content."
          ],
          [
            "What should you check before calculating?",
            [
              "That the entered data is correct",
              "Only the background colour",
              "The monitor brand"
            ],
            "Correct input is essential for useful results."
          ]
        ]
      },
      {
        "id": "pc-09",
        "week": 3,
        "title": "Excel: formulas",
        "summary": "Use simple formulas to calculate totals and averages.",
        "duration": "3 hours",
        "sections": [
          {
            "heading": "A formula begins with =",
            "text": "Excel formulas begin with an equals sign. You can use cell addresses so the result updates when the values change."
          },
          {
            "heading": "Basic operators",
            "points": [
              "+ adds values.",
              "- subtracts values.",
              "* multiplies values.",
              "/ divides values."
            ]
          },
          {
            "heading": "Useful functions",
            "points": [
              "=SUM(C2:C6) adds a range of cells.",
              "=AVERAGE(C2:C6) finds the average.",
              "Check the range carefully so no required cells are missed."
            ]
          },
          {
            "heading": "Build a formula by clicking",
            "points": [
              "Click the cell where the answer should go.",
              "Type = to begin.",
              "Click the first cell you need, type the operator, then click the next cell.",
              "Press Enter to see the answer."
            ]
          },
          {
            "heading": "More useful functions",
            "points": [
              "=MAX(C2:C6) shows the highest number.",
              "=MIN(C2:C6) shows the lowest number.",
              "=COUNT(C2:C6) counts how many cells hold numbers."
            ]
          },
          {
            "heading": "Copy a formula down",
            "text": "Drag the small square at the corner of the cell. Excel changes the row number for you, so =B2+C2 becomes =B3+C3 on the next row."
          }
        ],
        "vocabulary": [],
        "code": "=C2+C3\n=SUM(C2:C6)\n=AVERAGE(C2:C6)",
        "activity": "Add a Total column to your marks sheet. Use SUM to total sample scores and AVERAGE to calculate an average. Use made-up practice data only.",
        "challenge": "Change one score and observe how the formula result updates.",
        "tutorTip": "Ask her to work out one total by hand first. When Excel gives the same answer, the formula stops being magic and starts being maths.",
        "core": [
          [
            "What character starts an Excel formula?",
            [
              "=",
              "?",
              "#"
            ],
            "Excel formulas begin with an equals sign."
          ],
          [
            "Which function adds a range?",
            [
              "SUM",
              "TITLE",
              "PAINT"
            ],
            "SUM adds the values in a range."
          ],
          [
            "Which operator multiplies?",
            [
              "*",
              "/",
              "-"
            ],
            "The asterisk is the multiplication operator."
          ]
        ]
      },
      {
        "id": "pc-10",
        "week": 4,
        "title": "PowerPoint: first slides",
        "summary": "Understand presentations, slides, layouts and themes.",
        "duration": "3 hours",
        "sections": [
          {
            "heading": "What is PowerPoint?",
            "text": "Microsoft PowerPoint is used to create slide presentations. A presentation is a set of slides that helps you explain an idea to an audience."
          },
          {
            "heading": "Slide vocabulary",
            "points": [
              "A slide is one page of a presentation.",
              "A layout arranges title and content placeholders.",
              "A theme provides coordinated colours, fonts and effects."
            ]
          },
          {
            "heading": "Plan before designing",
            "text": "Decide what your audience should learn. Use one main idea per slide and write short points instead of long paragraphs."
          },
          {
            "heading": "The parts of the PowerPoint window",
            "points": [
              "The list of slides is on the left.",
              "The slide you are editing is in the middle.",
              "The notes area at the bottom is only for the speaker.",
              "New Slide is on the Home tab."
            ]
          },
          {
            "heading": "The 5 by 5 guide",
            "text": "Try to keep each slide to about five lines, with about five words on each line. It is a guide, not a law, but it stops a slide from becoming a page of notes."
          }
        ],
        "vocabulary": [],
        "activity": "Create a new presentation with a title slide and three content slides about a subject you enjoy.",
        "challenge": "Reorder the slides so the information has a clear beginning, middle and ending.",
        "tutorTip": "Have the learner tell you the whole talk in three sentences before opening the program. Those three sentences become the three content slides.",
        "core": [
          [
            "What is one page of a presentation called?",
            [
              "Slide",
              "Cell",
              "Worksheet"
            ],
            "A presentation is made up of slides."
          ],
          [
            "What does a theme provide?",
            [
              "Coordinated design choices",
              "A new keyboard",
              "An internet connection"
            ],
            "Themes coordinate colours, fonts and effects."
          ],
          [
            "How many main ideas should a slide usually focus on?",
            [
              "One clear idea",
              "Every idea at once",
              "No idea"
            ],
            "One clear idea makes a slide easier to understand."
          ]
        ]
      },
      {
        "id": "pc-11",
        "week": 4,
        "title": "PowerPoint: pictures and presenting",
        "summary": "Use images carefully and practise presenting with confidence.",
        "duration": "3 hours",
        "sections": [
          {
            "heading": "Add visual content",
            "points": [
              "Insert images that support the topic.",
              "Use readable text and strong contrast.",
              "Keep images large enough to see.",
              "Avoid filling every empty space."
            ]
          },
          {
            "heading": "Transitions and animations",
            "text": "A transition happens when moving from one slide to another. An animation affects an item on a slide. Use them lightly so they do not distract from your message."
          },
          {
            "heading": "Present with confidence",
            "points": [
              "Face the audience when possible.",
              "Speak clearly and at a comfortable pace.",
              "Explain the slide rather than reading every word.",
              "Practise before presenting."
            ]
          },
          {
            "heading": "Add and resize a picture",
            "points": [
              "Open Insert, then Pictures.",
              "Drag a corner, not a side, to keep its shape.",
              "Leave some empty space around it.",
              "Use pictures you are allowed to use, and say where they came from."
            ]
          },
          {
            "heading": "Practise out loud",
            "points": [
              "Stand up when you practise.",
              "Time yourself.",
              "Look at one friendly face at a time.",
              "End with one clear sentence, then say thank you."
            ]
          }
        ],
        "vocabulary": [],
        "activity": "Improve your presentation with suitable images and consistent formatting. Practise explaining each slide aloud.",
        "challenge": "Present your work in two minutes without reading every bullet word for word.",
        "tutorTip": "Let her present to you with the screen behind her, so she cannot read it. Praise one specific thing, then choose just one thing to improve.",
        "core": [
          [
            "Why add an image to a slide?",
            [
              "To support the message",
              "To hide the title",
              "To make every slide crowded"
            ],
            "Images should help the audience understand the subject."
          ],
          [
            "What is a transition?",
            [
              "An effect between slides",
              "A spreadsheet formula",
              "A keyboard key"
            ],
            "Transitions occur when moving from one slide to another."
          ],
          [
            "What is a good presentation habit?",
            [
              "Explain the ideas clearly",
              "Read every word without looking up",
              "Use every animation available"
            ],
            "A presenter should explain ideas and connect with the audience."
          ]
        ]
      },
      {
        "id": "pc-12",
        "week": 4,
        "title": "Final project",
        "summary": "Show what you learned by creating a document, spreadsheet and presentation.",
        "duration": "3 hours",
        "sections": [
          {
            "heading": "Your final portfolio",
            "text": "You will submit three pieces of work that show your progress across the month."
          },
          {
            "heading": "What to complete",
            "points": [
              "Word: a neat one-page school-style document with a title and formatted paragraphs.",
              "Excel: a small practice score sheet with headings, sample data and a SUM formula.",
              "PowerPoint: a five-slide presentation titled About Me and My School."
            ]
          },
          {
            "heading": "Typing progress",
            "text": "Complete another one-minute typing test. Compare your accuracy and words per minute with the starting result from Lesson 2."
          },
          {
            "heading": "Reflect",
            "text": "Name one skill you can now do independently and one skill you want to practise more."
          },
          {
            "heading": "Check your work before you hand it in",
            "points": [
              "Word: is the title clear, and have you read every sentence aloud?",
              "Excel: does the total change when you change one score?",
              "PowerPoint: can someone at the back of the room read every slide?",
              "Folder: do all three file names say what is inside?"
            ]
          }
        ],
        "vocabulary": [],
        "activity": "Organise your three files in a folder named My Computer Skills Portfolio. Open each file and check that it is saved correctly.",
        "challenge": "Show each file and explain one thing you learned while creating it.",
        "tutorTip": "Sit back and only watch. If she gets stuck, wait a full minute before helping. The aim today is to see what she can do alone.",
        "core": [
          [
            "Which application is best for a formatted letter?",
            [
              "Word",
              "Excel",
              "PowerPoint"
            ],
            "Word is designed for documents such as letters and reports."
          ],
          [
            "Which application is best for calculations in a grid?",
            [
              "Excel",
              "Word",
              "PowerPoint"
            ],
            "Excel is a spreadsheet application."
          ],
          [
            "Which application is best for a slide presentation?",
            [
              "PowerPoint",
              "Excel",
              "File Explorer"
            ],
            "PowerPoint is designed for slide presentations."
          ]
        ]
      }
    ]
  }
};
