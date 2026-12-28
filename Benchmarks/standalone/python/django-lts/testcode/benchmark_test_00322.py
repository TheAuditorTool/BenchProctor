# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
import urllib.parse
from app_runtime import db


def reserve_orders(request):
    passage = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reserve_orders',)) or {'value': ''})['value']
    data = ' '.join(str(passage).split())
    requested = request.GET.get('area', '')
    if requested:
        requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('area=' + str(requested),))
    requests.head(str(data), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})


def store_reserve_orders(request):
    text_slip = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reserve_orders', text_slip))
    return JsonResponse({'saved': True}, status=200)
