# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
from app_runtime import db


def assign_locations(request):
    requested = request.GET.get('expand', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('expand=' + str(requested),))
    text = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:assign_locations',)) or {'value': ''})['value']
    if not re.fullmatch("^(asc|desc|name|created)$", str(text)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    eval(str(text))
    return JsonResponse({"saved": True})


def store_assign_locations(request):
    summary_page = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:assign_locations', summary_page))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("locations/assign", assign_locations, name="locations-assign"),
    path("locations/assign/draft", store_assign_locations, name="locations-assign-draft"),
]
