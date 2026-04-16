export const docsHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Developer Portal | Dynamic SQLite API</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        :root {
            --bg: #ffffff;
            --sidebar-bg: #f8fafc;
            --border: #e2e8f0;
            --text-main: #0f172a;
            --text-dim: #64748b;
            --accent: #4f46e5;
            --accent-soft: #eef2ff;
            --danger: #ef4444;
            --code-bg: #0f172a;
            --code-text: #e2e8f0;
            --success: #10b981;
        }
        * { box-sizing: border-box; }
        body { font-family: 'Plus Jakarta Sans', sans-serif; background-color: var(--bg); color: var(--text-main); margin: 0; padding: 0; display: flex; min-height: 100vh; overflow: hidden; }

        nav { width: 300px; min-width: 300px; background: var(--sidebar-bg); border-right: 1px solid var(--border); display: flex; flex-direction: column; height: 100vh; }
        .nav-brand { padding: 0 1.5rem 1.5rem; display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem; }
        .nav-brand-logo { width: 2rem; height: 2rem; background: var(--accent); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: white; font-weight: 800; }
        .nav-links { flex: 1; overflow-y: auto; padding: 0 1rem; }
        .nav-group-label { font-size: 0.7rem; font-weight: 800; color: var(--text-dim); text-transform: uppercase; letter-spacing: 0.1em; padding: 1.5rem 0.5rem 0.5rem; }
        .nav-link { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem 1rem; border-radius: 8px; font-size: 0.85rem; font-weight: 600; color: var(--text-dim); text-decoration: none; cursor: pointer; transition: all 0.2s; margin-bottom: 0.25rem; }
        .nav-link:hover { background: #f1f5f9; color: var(--text-main); }
        .nav-link.active { background: white; color: var(--accent); box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
        .nav-link .method-badge { font-family: monospace; font-size: 0.65rem; padding: 0.2rem 0.4rem; border-radius: 4px; font-weight: 800; min-width: 45px; text-align: center; }
        .badge-get { background: #dbeafe; color: #1d4ed8; }
        .badge-post { background: #d1fae5; color: #059669; }
        .badge-put { background: #fef3c7; color: #d97706; }
        .badge-delete { background: #fee2e2; color: #dc2626; }

        .console { flex: 1; background: white; padding: 2.5rem; overflow-y: auto; display: flex; flex-direction: column; gap: 2rem; border-right: 1px solid var(--border); height: 100vh; }
        .console-header h2 { font-size: 1.5rem; font-weight: 800; margin: 0; }
        .console-header p { font-size: 0.9rem; color: var(--text-dim); margin-top: 0.4rem; line-height: 1.5; }
        .form-group { display: flex; flex-direction: column; gap: 0.4rem; margin-bottom: 1rem; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        label { font-size: 0.75rem; font-weight: 700; color: var(--text-main); }
        input, textarea { border: 1px solid var(--border); border-radius: 8px; padding: 0.65rem; font-family: inherit; font-size: 0.85rem; }
        input:focus, textarea:focus { outline: none; border-color: var(--accent); }
        .btn-large { background: var(--accent); color: white; border: none; padding: 0.9rem; border-radius: 10px; font-weight: 700; cursor: pointer; transition: all 0.2s; margin-top: 0.5rem; }
        .btn-large:hover { background: #4338ca; transform: translateY(-1px); }

        .snippet-panel { width: 450px; min-width: 400px; background: #fafafa; padding: 2rem; overflow-y: auto; display: flex; flex-direction: column; gap: 2rem; height: 100vh; }
        .snippet-card { background: var(--code-bg); border-radius: 12px; padding: 1.25rem; }
        .snippet-label { font-size: 0.7rem; font-weight: 800; color: #94a3b8; text-transform: uppercase; margin-bottom: 0.75rem; display: flex; justify-content: space-between; align-items: center; }
        .copy-btn { cursor: pointer; border: 1px solid #334155; padding: 0.2rem 0.4rem; border-radius: 4px; transition: all 0.2s; }
        .copy-btn:hover { background: #1e293b; color: white; }
        pre { font-family: monospace; font-size: 0.75rem; color: #cbd5e1; white-space: pre-wrap; margin: 0; word-break: break-all; }
        #responseArea { background: white; border: 1px solid var(--border); border-radius: 12px; padding: 1rem; }
        .status-badge { font-size: 0.65rem; font-weight: 800; padding: 0.2rem 0.5rem; border-radius: 20px; }
        .status-ok { background: #dcfce7; color: #166534; }
        .status-err { background: #fee2e2; color: #991b1b; }

        .hidden { display: none !important; }
        .helper-text { font-size: 0.65rem; color: var(--text-dim); }

        @media (max-width: 1200px) { 
            body { flex-direction: column; overflow: auto; height: auto; }
            nav, .console, .snippet-panel { width: 100%; height: auto; border: none; border-bottom: 1px solid var(--border); overflow: visible; }
        }
    </style>
</head>
<body>
    <nav>
        <div class="nav-brand"><h1>SMOl APIs</h1></div>
        <div class="nav-links">
            <div class="nav-group-label">Core Operations</div>
            <div class="nav-link active" onclick="switchAction(event, 'create')"><span class="method-badge badge-post">POST</span><span>Create Table</span></div>
            <div class="nav-link" onclick="switchAction(event, 'fetch')"><span class="method-badge badge-get">GET</span><span>Fetch All</span></div>
            <div class="nav-link" onclick="switchAction(event, 'update')"><span class="method-badge badge-put">PUT</span><span>Update Entry</span></div>
            <div class="nav-link" onclick="switchAction(event, 'delete_one')"><span class="method-badge badge-delete">DELETE</span><span>Delete Entry</span></div>
            <div class="nav-group-label">Management</div>
            <div class="nav-link" onclick="switchAction(event, 'delete_all')"><span class="method-badge badge-delete">DELETE</span><span>Clear Data</span></div>
            <div class="nav-link" onclick="switchAction(event, 'drop')"><span class="method-badge badge-delete">DELETE</span><span>Drop Table</span></div>
            <div class="nav-link" onclick="switchAction(event, 'schema')"><span class="method-badge badge-get">GET</span><span>Inspect Schema</span></div>
        </div>
    </nav>

    <div class="console">
        <div class="console-header"><h2 id="actionTitle">Create Table</h2><p id="actionDesc">Initialize a table by posting data.</p></div>
        
        <div class="form-row">
            <div class="form-group"><label>App Name</label><input type="text" id="appInput" value="myApp"></div>
            <div class="form-group"><label>Table Name</label><input type="text" id="tableInput" value="users"></div>
        </div>

        <div class="form-group field-id hidden"><label>ID</label><input type="text" id="idInput" value="1"></div>
        <div class="form-group field-pk"><label>Primary Key (Optional)</label><input type="text" id="pkInput" value="" placeholder="e.g. email"></div>

        <div class="form-row field-query hidden">
            <div class="form-group">
                <label>Filter</label>
                <input type="text" id="filterInput" placeholder="e.g. name:Alice">
                <span class="helper-text">Format: column:value</span>
            </div>
            <div class="form-group">
                <label>Search</label>
                <input type="text" id="searchInput" placeholder="Search text...">
            </div>
        </div>

        <div class="form-row field-query hidden">
            <div class="form-group"><label>Limit</label><input type="number" id="limitInput" value="10"></div>
            <div class="form-group"><label>Offset</label><input type="number" id="offsetInput" value="0"></div>
        </div>

        <div class="form-group field-body"><label>JSON Payload</label><textarea id="bodyInput" rows="6">{"name": "Alice", "email": "alice@ex.com"}</textarea></div>
        
        <button class="btn-large" onclick="execute()">Execute Action</button>
    </div>

    <div class="snippet-panel">
        <div class="snippet-card"><div class="snippet-label"><span>CURL</span><span class="copy-btn" onclick="copy('curlSnippet')">Copy</span></div><pre id="curlSnippet"></pre></div>
        <div class="snippet-card"><div class="snippet-label"><span>Fetch</span><span class="copy-btn" onclick="copy('fetchSnippet')">Copy</span></div><pre id="fetchSnippet"></pre></div>
        <div id="responseArea">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
                <span style="font-size:0.7rem; font-weight:700;">Response</span>
                <span id="statusBadge" class="status-badge hidden"></span>
            </div>
            <pre id="outputView" style="color:var(--text-main); font-size:0.75rem;">{ "status": "Ready" }</pre>
        </div>
    </div>

    <script>
        let currentAction = 'create';
        const actions = {
            create: { title: 'Create Table', desc: 'Auto-create table from your JSON keys. An "id" column is always generated.', fields: ['app', 'table', 'pk', 'body'], method: 'POST' },
            fetch: { title: 'Fetch All', desc: 'Get records. Supports filter (col:val), search, and pagination.', fields: ['app', 'table', 'query'], method: 'GET' },
            update: { title: 'Update Entry', desc: 'Update record by ID.', fields: ['app', 'table', 'id', 'body'], method: 'PUT' },
            delete_one: { title: 'Delete Entry', desc: 'Delete record by ID.', fields: ['app', 'table', 'id'], method: 'DELETE' },
            delete_all: { title: 'Clear Data', desc: 'Delete all rows in the table.', fields: ['app', 'table'], method: 'DELETE' },
            drop: { title: 'Drop Table', desc: 'Completely remove the table.', fields: ['app', 'table'], method: 'DELETE', query: 'drop=true' },
            schema: { title: 'Inspect Schema', desc: 'View all table definitions.', fields: ['app'], method: 'GET' }
        };

        function switchAction(e, key) {
            currentAction = key;
            const action = actions[key];
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            if(e) e.currentTarget.classList.add('active');
            document.getElementById('actionTitle').innerText = action.title;
            document.getElementById('actionDesc').innerText = action.desc;
            
            document.querySelector('.field-id').classList.toggle('hidden', !action.fields.includes('id'));
            document.querySelector('.field-pk').classList.toggle('hidden', !action.fields.includes('pk'));
            document.querySelector('.field-body').classList.toggle('hidden', !action.fields.includes('body'));
            document.querySelectorAll('.field-query').forEach(el => el.classList.toggle('hidden', !action.fields.includes('query')));
            
            updateSnippets();
        }

        function updateSnippets() {
            const action = actions[currentAction];
            const app = document.getElementById('appInput').value;
            const table = document.getElementById('tableInput').value;
            const id = document.getElementById('idInput').value;
            const pk = document.getElementById('pkInput').value;
            const body = document.getElementById('bodyInput').value;
            
            const search = document.getElementById('searchInput').value;
            const filter = document.getElementById('filterInput').value;
            const limit = document.getElementById('limitInput').value;
            const offset = document.getElementById('offsetInput').value;

            const base = window.location.origin;
            let path = \`/\${app}\`;
            if (action.fields.includes('table')) path += \`/\${table}\`;
            if (action.fields.includes('id')) path += \`/\${id}\`;
            
            const params = new URLSearchParams();
            if (action.query) {
                const parts = action.query.split('=');
                params.append(parts[0], parts[1]);
            }
            if (action.fields.includes('pk') && pk) params.append('pk', pk);
            
            if (action.fields.includes('query')) {
                if(search) params.append('search', search);
                if(filter) params.append('filter', filter);
                if(limit && limit != 10) params.append('limit', limit);
                if(offset && offset != 0) params.append('offset', offset);
            }

            const qString = params.toString() ? '?' + params.toString() : '';
            const url = \`\${base}\${path}\${qString}\`;

            let curl = \`curl -X \${action.method} "\${url}"\`;
            if (action.fields.includes('body')) curl += \` \\\\\n  -H "Content-Type: application/json" \\\\\n  -d '\${body}'\`;
            document.getElementById('curlSnippet').innerText = curl;

            let fetchCode = \`fetch("\${url}", {\n  method: "\${action.method}"\`;
            if (action.fields.includes('body')) fetchCode += \`,\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify(\${body})\`;
            fetchCode += \`\n}).then(res => res.json()).then(console.log);\`;
            document.getElementById('fetchSnippet').innerText = fetchCode;
        }

        async function execute() {
            const action = actions[currentAction];
            const out = document.getElementById('outputView');
            const bad = document.getElementById('statusBadge');
            out.innerText = "Executing...";
            bad.classList.add('hidden');
            
            const app = document.getElementById('appInput').value, table = document.getElementById('tableInput').value, id = document.getElementById('idInput').value, pk = document.getElementById('pkInput').value, body = document.getElementById('bodyInput').value, search = document.getElementById('searchInput').value, filter = document.getElementById('filterInput').value, limit = document.getElementById('limitInput').value, offset = document.getElementById('offsetInput').value, base = window.location.origin;
            
            let path = \`/\${app}\`;
            if(action.fields.includes('table')) path += \`/\${table}\`;
            if(action.fields.includes('id')) path += \`/\${id}\`;
            
            const params = new URLSearchParams();
            if(action.query) { const p = action.query.split('='); params.append(p[0], p[1]); }
            if(action.fields.includes('pk') && pk) params.append('pk', pk);
            if(action.fields.includes('query')) {
                if(search) params.append('search', search);
                if(filter) params.append('filter', filter);
                if(limit) params.append('limit', limit);
                if(offset) params.append('offset', offset);
            }
            const qString = params.toString() ? '?' + params.toString() : '';
            const url = \`\${base}\${path}\${qString}\`;
            
            const opt = { method: action.method };
            if(action.fields.includes('body')) { opt.headers = { 'Content-Type': 'application/json' }; opt.body = body; }
            try {
                const res = await fetch(url, opt);
                const data = await res.json();
                bad.innerText = \`\${res.status} \${res.statusText}\`;
                bad.className = \`status-badge \${res.ok ? 'status-ok' : 'status-err'}\`;
                bad.classList.remove('hidden');
                out.innerText = JSON.stringify(data, null, 2);
            } catch (err) { out.innerText = "Error: " + err.message; }
        }

        function copy(id) { navigator.clipboard.writeText(document.getElementById(id).innerText); alert('Copied!'); }
        ['appInput', 'tableInput', 'idInput', 'pkInput', 'bodyInput', 'searchInput', 'filterInput', 'limitInput', 'offsetInput'].forEach(id => document.getElementById(id).addEventListener('input', updateSnippets));
        updateSnippets();
    </script>
</body>
</html>
`;
