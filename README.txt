ABHAY PRATAP SINGH - PORTFOLIO (with AI chatbot)

RUN LOCALLY (fastest)
1. Unzip the folder.
2. Open config.js and paste your Gemini key:  GEMINI_API_KEY:"YOUR_KEY"
   (get a free key at aistudio.google.com/apikey)
3. Double-click index.html. Click "Ask AI" and chat.
   If the chat shows an error when opened as a file, run a tiny local server instead:
   open a terminal in this folder and run:  npx serve     (or use VS Code "Live Server")

PUT IT ONLINE WITHOUT LEAKING YOUR KEY (Netlify, free)
1. Put this folder in a GitHub repo and import it on netlify.com
   (the drag-and-drop upload does NOT run the chat function).
2. Keep GEMINI_API_KEY empty in config.js.
3. Netlify > Site settings > Environment variables > add GEMINI_API_KEY = your key.
4. Redeploy. The chat now calls netlify/functions/chat.js, which holds the key privately.

EDIT WHAT THE CHATBOT KNOWS
Open profile.js. It is plain text about you; change it whenever your resume changes.

UPDATE THE RESUME
Replace assets/Abhay_Pratap_Singh_Resume.pdf with your new PDF (same file name).
