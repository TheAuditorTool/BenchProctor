# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
from app_runtime import db


def create_reservations(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:create_reservations',)) or {'value': ''})['value']
    block_page = 'json' if str(stored_value).lstrip().startswith('{') else 'text'
    match block_page:
        case 'json':
            data = str(stored_value).strip()
        case _:
            data = str(stored_value)
    requested = request.GET.get('signature', '')
    if requested:
        requested = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(requested))
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True, "signature": requested})


def store_create_reservations(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:create_reservations', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("reservations/create", create_reservations, name="reservations-create"),
    path("reservations/create/draft", store_create_reservations, name="reservations-create-draft"),
]
