# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re
from app_runtime import db
import contextvars


scheme_line: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def list_deposits(request):
    notice = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:list_deposits',)) or {'value': ''})['value']
    scheme_line.set(notice)
    data = scheme_line.get()
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    requests.get(str(data), allow_redirects=False)
    return JsonResponse({"saved": True})


def store_list_deposits(request):
    page_stack = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:list_deposits', page_stack))
    return JsonResponse({'saved': True}, status=200)
