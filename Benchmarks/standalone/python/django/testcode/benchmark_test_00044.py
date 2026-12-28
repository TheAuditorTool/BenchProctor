# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from dataclasses import dataclass
from app_runtime import db


@dataclass
class RegisterRecord:
    payload: str
    content_type: str = 'text/plain'

def publish_surveys(request):
    strip = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:publish_surveys',)) or {'value': ''})['value']
    listing_card = RegisterRecord(payload=strip)
    data = listing_card.payload
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return JsonResponse({"saved": True})


def store_publish_surveys(request):
    snapshot = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:publish_surveys', snapshot))
    return JsonResponse({'saved': True}, status=200)
