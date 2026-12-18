#!/usr/bin/env python3
"""AMVORYA Desktop: local-only server (127.0.0.1), Python stdlib, no dependencies."""
import http.server, socketserver, threading, webbrowser, os, sys
BASE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(BASE, "app") if os.path.isdir(os.path.join(BASE, "app")) else BASE
PORT = 8791
class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)
    def log_message(self, *a):
        pass
def main():
    if not os.path.isdir(ROOT):
        print("Missing app/ folder next to this file."); sys.exit(1)
    with socketserver.TCPServer(("127.0.0.1", PORT), Handler) as srv:
        url = f"http://127.0.0.1:{PORT}/"
        print("AMVORYA Desktop:", url, "(Ctrl+C to stop)")
        threading.Timer(0.6, lambda: webbrowser.open(url)).start()
        try:
            srv.serve_forever()
        except KeyboardInterrupt:
            print("\nStopped.")
if __name__ == "__main__":
    main()
