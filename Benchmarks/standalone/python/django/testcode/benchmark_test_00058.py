# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from app_runtime import db


def transfer_clinics(request):
    record = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:transfer_clinics',)) or {'value': ''})['value']
    data = str(record).replace('\x00', '')
    item_part = json.loads(str(data)).get('profile')
    name = item_part['display_name'].strip()
    return JsonResponse({'name': name}, status=200)


def store_transfer_clinics(request):
    extent = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:transfer_clinics', extent))
    return JsonResponse({'saved': True}, status=200)
