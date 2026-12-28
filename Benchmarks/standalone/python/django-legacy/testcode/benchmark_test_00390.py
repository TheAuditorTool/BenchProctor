# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re
from app_runtime import db
import contextvars


blueprint_batch: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def restore_articles(request):
    phrase_line = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:restore_articles',)) or {'value': ''})['value']
    blueprint_batch.set(phrase_line)
    data = blueprint_batch.get()
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    requests.get(str(data), allow_redirects=False)
    return JsonResponse({"saved": True})


def store_restore_articles(request):
    panel_column = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:restore_articles', panel_column))
    return JsonResponse({'saved': True}, status=200)
