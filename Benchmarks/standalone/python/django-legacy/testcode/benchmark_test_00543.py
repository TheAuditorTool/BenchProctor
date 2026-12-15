# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
from app_runtime import db


def close_timesheets(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:close_timesheets',)) or {'value': ''})['value']
    data = str(stored_value).replace('\x00', '')
    target = str(data)
    if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    processed = target
    return HttpResponse(status=302, headers={'Location': str(processed)})


def store_close_timesheets(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:close_timesheets', draft))
    return JsonResponse({'saved': True}, status=200)
