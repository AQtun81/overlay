import { dotnet } from '../_framework/dotnet.js'

const { setModuleImports, getAssemblyExports, getConfig } = await dotnet
    .withDiagnosticTracing(false)
    .withApplicationArgumentsFromQuery()
    .create();

setModuleImports('main.js', {
    SetInnerText:         (elementId, text)     => { document.getElementById(elementId).textContent = text; },
    OnReady:              ()                    => { document.dispatchEvent(new Event('cs:ready')); window.csReady = true; },
    LocalStorageGet:      (itemName)            => { return localStorage.getItem(itemName) }
});

const config = getConfig();
const exports = await getAssemblyExports(config.mainAssemblyName);

window.cs = {
    getBase64:       (text)    => exports.Program.GetBase64(text)
};

await dotnet.run();