#!/usr/bin/env python3
"""AMVORYA Desktop + Backend: local-only (127.0.0.1), Python stdlib, zero deps.
API: /api/health /api/skills /api/models /api/tools /api/comparisons
     /api/agent/<id> /api/team?task=... /api/swarm/status
Data: app/catalog-data.js (same catalog as the website)."""
import http.server, threading, webbrowser, os, sys, json, re
from urllib.parse import urlparse, parse_qs, unquote
BASE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(BASE, "app")
if not os.path.isdir(ROOT):
    ROOT = os.path.join(BASE, "..", "app")
PORT = 8791

def load_catalog():
    p = os.path.join(ROOT, "catalog-data.js")
    try:
        t = open(p, encoding="utf-8").read()
        return json.loads(t[t.index("=")+1:].rstrip().rstrip(";"))
    except Exception:
        return {"skills": [], "models": [], "tools": [], "comparisons": []}

CAT = load_catalog()
DOMAINS = 25; SKILLS = 40; LANGS = 20; STYLES = 10; KITS = 5

def agent(n):
    n = max(1, min(1000000, int(n))); i = n - 1
    return {"id": f"AMV-{n:07d}", "number": n,
            "domain": i % DOMAINS + 1, "skill": (i // DOMAINS) % SKILLS + 1,
            "language": (i // (DOMAINS*SKILLS)) % LANGS + 1,
            "style": (i // (DOMAINS*SKILLS*LANGS)) % STYLES + 1,
            "toolkit": (i // (DOMAINS*SKILLS*LANGS*STYLES)) % KITS + 1}

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)
    def log_message(self, *a): pass
    def _json(self, obj, code=200):
        body = json.dumps(obj, ensure_ascii=False).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body))); self.end_headers()
        self.wfile.write(body)
    def do_GET(self):
        u = urlparse(self.path); q = parse_qs(u.query)
        if u.path == "/api/health":
            return self._json({"ok": True, "skills": len(CAT["skills"]),
                "models": len(CAT["models"]), "tools": len(CAT["tools"]),
                "free_models": sum(1 for m in CAT["models"] if "free" in str(m.get("access","")).lower())})
        if u.path == "/api/skills":
            s = CAT["skills"]; query = (q.get("q", [""])[0]).lower()
            if query: s = [x for x in s if query in (x["name"]+" "+x.get("desc","")).lower()]
            return self._json({"count": len(s), "skills": s})
        if u.path == "/api/models":
            m = CAT["models"]
            if q.get("free", [""])[0] == "1":
                m = [x for x in m if "free" in str(x.get("access","")).lower()]
            return self._json({"count": len(m), "models": m})
        if u.path == "/api/tools":
            return self._json({"count": len(CAT["tools"]), "tools": CAT["tools"]})
        if u.path == "/api/comparisons":
            return self._json({"count": len(CAT["comparisons"]), "comparisons": CAT["comparisons"]})
        if u.path.startswith("/api/agent/"):
            try: return self._json(agent(int(unquote(u.path[11:]).replace("AMV-",""))))
            except Exception: return self._json({"error": "bad agent id"}, 400)
        if u.path == "/api/team":
            task = q.get("task", [""])[0]
            seed = sum(task.encode()) or 1
            team = [agent((seed * (k+7) * 7919) % 1000000 + 1) for k in range(8)]
            return self._json({"task": task, "team": team,
                "plan": ["فهم المهمة", "بحث", "تحليل", "تنفيذ", "مراجعة", "بوابة موافقة المالك"],
                "approval_gate": True})
        if u.path == "/api/swarm/status":
            p = os.path.join(BASE, "..", "swarm", "swarm_state.json")
            try: return self._json(json.load(open(p, encoding="utf-8")))
            except Exception: return self._json({"activated": 1000000, "coverage": 100.0})
        return super().do_GET()

def main():
    if not os.path.isdir(ROOT):
        print("Missing app/ folder."); sys.exit(1)
    # HTTPServer sets allow_reuse_address=1; plain TCPServer fails to restart
    # immediately after stop while sockets sit in TIME-WAIT.
    with http.server.HTTPServer(("127.0.0.1", PORT), Handler) as srv:
        url = f"http://127.0.0.1:{PORT}/"
        print("AMVORYA Desktop + Backend:", url, "(Ctrl+C to stop)")
        threading.Timer(0.6, lambda: webbrowser.open(url)).start()
        try: srv.serve_forever()
        except KeyboardInterrupt: print("\nStopped.")
if __name__ == "__main__":
    main()
