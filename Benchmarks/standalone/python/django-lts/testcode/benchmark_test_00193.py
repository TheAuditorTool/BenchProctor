# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
from app_runtime import db


def cancel_allocations(request):
    requested = request.GET.get('ratio', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('ratio=' + str(requested),))
    panel = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:cancel_allocations',)) or {'value': ''})['value']
    data = panel if panel else 'default'
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)


def store_cancel_allocations(request):
    content_part = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:cancel_allocations', content_part))
    return JsonResponse({'saved': True}, status=200)
