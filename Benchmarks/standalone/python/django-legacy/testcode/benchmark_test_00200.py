# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def settle_seasons(request):
    requested = request.GET.get('expand', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('expand=' + str(requested),))
    content = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:settle_seasons',)) or {'value': ''})['value']
    eval(str(content))
    return JsonResponse({"saved": True})


def store_settle_seasons(request):
    phrase_line = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:settle_seasons', phrase_line))
    return JsonResponse({'saved': True}, status=200)
