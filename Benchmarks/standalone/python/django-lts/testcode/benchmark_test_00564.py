# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from app_runtime import db


def show_deposits(request):
    chunk = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:show_deposits',)) or {'value': ''})['value']
    def recast_block(posting_line):
        yield posting_line
    data = next(recast_block(chunk))
    block = json.loads(data)
    return JsonResponse({'parsed': str(block)}, status=200)


def store_show_deposits(request):
    fragment = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:show_deposits', fragment))
    return JsonResponse({'saved': True}, status=200)
