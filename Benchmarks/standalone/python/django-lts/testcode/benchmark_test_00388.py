# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from app_runtime import db


def extend_donations(request):
    piece = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:extend_donations',)) or {'value': ''})['value']
    def restate_sheet(value):
        return value.strip()
    data = restate_sheet(piece)
    detail_entry = json.loads(str(data))
    heading = detail_entry.get('plan', 'basic')
    return JsonResponse({'plan': str(heading)}, status=200)


def store_extend_donations(request):
    topic = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:extend_donations', topic))
    return JsonResponse({'saved': True}, status=200)
