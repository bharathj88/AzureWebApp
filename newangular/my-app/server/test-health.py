import urllib.request
req = urllib.request.Request('http://127.0.0.1:3001/api/agent/health', headers={'Accept': 'application/json'})
with urllib.request.urlopen(req) as r:
    print(r.status)
    print(r.read().decode())
