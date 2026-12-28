# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import pickle
from app_runtime import db


def activate_leases(request):
    block = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:activate_leases',)) or {'value': ''})['value']
    def reshape_item(detail_entry):
        yield detail_entry
    data = next(reshape_item(block))
    pickle.loads(base64.b64decode(data))
    return JsonResponse({"saved": True})


def store_activate_leases(request):
    piece = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:activate_leases', piece))
    return JsonResponse({'saved': True}, status=200)
