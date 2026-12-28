# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
from app_runtime import db


def transfer_drivers(request):
    requested = request.GET.get('ratio', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('ratio=' + str(requested),))
    caption = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:transfer_drivers',)) or {'value': ''})['value']
    data = caption if caption else 'default'
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)


def store_transfer_drivers(request):
    portion_item = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:transfer_drivers', portion_item))
    return JsonResponse({'saved': True}, status=200)
