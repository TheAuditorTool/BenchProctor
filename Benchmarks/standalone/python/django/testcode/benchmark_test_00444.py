# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from django.http import HttpResponse
from app_runtime import db


def approve_receipts(request):
    caption = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:approve_receipts',)) or {'value': ''})['value']
    data = ','.join(map(str.strip, str(caption).split(',')))
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/app/data/' + str(data), 'r') as note_leaf:
        sample = note_leaf.read()
    return HttpResponse(sample)


def store_approve_receipts(request):
    memo = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:approve_receipts', memo))
    return JsonResponse({'saved': True}, status=200)
