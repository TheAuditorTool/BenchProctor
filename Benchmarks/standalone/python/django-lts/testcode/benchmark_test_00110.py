# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from app_runtime import db


def assign_terms(request):
    row = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:assign_terms',)) or {'value': ''})['value']
    data = str(row).replace('\x00', '')
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True})


def store_assign_terms(request):
    extent_field = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:assign_terms', extent_field))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("terms/assign", assign_terms, name="terms-assign"),
    path("terms/assign/draft", store_assign_terms, name="terms-assign-draft"),
]
