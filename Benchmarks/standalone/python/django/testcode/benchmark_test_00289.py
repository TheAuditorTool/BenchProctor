# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from app_runtime import db


def update_appointments(request):
    notice = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:update_appointments',)) or {'value': ''})['value']
    data = str(notice).replace('\x00', '')
    note_sheet = json.loads(str(data)).get('profile')
    if note_sheet is None:
        return JsonResponse({'error': 'no profile'}, status=400)
    name = note_sheet['display_name'].strip()
    return JsonResponse({'name': name}, status=200)


def store_update_appointments(request):
    fragment = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:update_appointments', fragment))
    return JsonResponse({'saved': True}, status=200)
