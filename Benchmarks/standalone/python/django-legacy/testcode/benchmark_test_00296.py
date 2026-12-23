# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import hmac
import os
from app_runtime import db


def suspend_proposals(request):
    memo = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:suspend_proposals',)) or {'value': ''})['value']
    data = [item for item in [memo, None] if item is not None][0]
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


def store_suspend_proposals(request):
    outline_strip = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:suspend_proposals', outline_strip))
    return JsonResponse({'saved': True}, status=200)
