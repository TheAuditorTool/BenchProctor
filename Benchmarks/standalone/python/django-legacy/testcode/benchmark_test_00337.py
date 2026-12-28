# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from app_runtime import db, db_conn


def settle_programs(request):
    outline = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:settle_programs',)) or {'value': ''})['value']
    data = str(outline).replace('\x00', '')
    requested = request.GET.get('per_page', '25')
    try:
        requested = int(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    request.session['per_page'] = requested
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return JsonResponse({"saved": True})


def store_settle_programs(request):
    section_part = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:settle_programs', section_part))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("programs/settle", settle_programs, name="programs-settle"),
    path("programs/settle/draft", store_settle_programs, name="programs-settle-draft"),
]
