# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from app_runtime import db


def reserve_appointments(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reserve_appointments',)) or {'value': ''})['value']
    data = str(stored_value).replace('\x00', '')
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (processed,))
    return JsonResponse({"saved": True})


def store_reserve_appointments(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reserve_appointments', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("appointments/reserve", reserve_appointments, name="appointments-reserve"),
    path("appointments/reserve/draft", store_reserve_appointments, name="appointments-reserve-draft"),
]
