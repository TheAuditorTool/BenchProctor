# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from pydantic import create_model
from app_runtime import db


def split_events(request):
    memo = request.body.decode('utf-8')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    data = str(memo)[:1048576]
    requested = request.GET.get('scope', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    request.session['scope'] = requested
    entry_unit = request.session.get('owned_records') or []
    chunk = str(data).strip()
    if not chunk.isdigit() or int(chunk) >= len(entry_unit):
        return JsonResponse({'error': 'forbidden'}, status=403)
    data = str(entry_unit[int(chunk)])
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JsonResponse({'deleted': len(ids)}, status=200)


urlpatterns = [
    path("events/split", split_events, name="events-split"),
]
