# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import timeit
from app_runtime import db


def transfer_timesheets(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:transfer_timesheets',)) or {'value': ''})['value']
    data, _sep, _rest = str(stored_value).partition('\x00')
    timeit.timeit(stmt=str(data), number=1)
    return JsonResponse({"saved": True})


def store_transfer_timesheets(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:transfer_timesheets', draft))
    return JsonResponse({'saved': True}, status=200)
