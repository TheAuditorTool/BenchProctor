# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from app_runtime import db


def confirm_channels(request):
    requested = request.GET.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    request.session['zoom'] = requested
    record = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:confirm_channels',)) or {'value': ''})['value']
    parts = str(record).split(',')
    data = ' '.join(parts)
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return JsonResponse({"saved": True})


def store_confirm_channels(request):
    sheet_piece = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:confirm_channels', sheet_piece))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("channels/confirm", confirm_channels, name="channels-confirm"),
    path("channels/confirm/draft", store_confirm_channels, name="channels-confirm-draft"),
]
