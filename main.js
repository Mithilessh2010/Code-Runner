let editor;

require.config({ paths: { vs: 'https://cdn.jsdelivr.net/npm/monaco-editor@0.34.1/min/vs' } });

require(["vs/editor/editor.main"], function () {
  editor = monaco.editor.create(document.getElementById("editor"), {
    value: "console.log('Hello from JavaScript!');",
    language: "javascript",
    theme: "vs-dark",
    automaticLayout: true
  });
});

language.onchange = () => {
  const lang = language.value;
  const starter = {
    javascript: "console.log('Hello from JavaScript!');",
    html: "<!DOCTYPE html><html><body><h1>Hello from HTML</h1></body></html>"
  };
  editor.setValue(starter[lang]);
  monaco.editor.setModelLanguage(editor.getModel(), lang);
};

async function runCode() {
  const lang = language.value;
  const code = editor.getValue();
  const output = document.getElementById("output");
  output.innerHTML = '';

  if (lang === 'javascript') {
    try {
      const oldLog = console.log;
      let logs = [];
      console.log = (...args) => logs.push(args.join(" "));
      eval(code);
      output.innerHTML = logs.join("<br>") || "✅ No output.";
      console.log = oldLog;
    } catch (e) {
      output.innerHTML = `<span style="color:red">${e}</span>`;
    }
  } else if (lang === 'html') {
    const iframe = document.createElement("iframe");
    iframe.srcdoc = code;
    iframe.style.width = "100%";
    iframe.style.height = "400px";
    iframe.style.border = "1px solid #333";
    iframe.style.background = "#fff";
    output.innerHTML = '';
    output.appendChild(iframe);
  }
}
