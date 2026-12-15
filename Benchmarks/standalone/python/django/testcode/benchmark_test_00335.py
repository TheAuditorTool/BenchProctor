# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from app_runtime import db


def update_itineraries(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:update_itineraries',)) or {'value': ''})['value']
    kind = 'json' if str(stored_value).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(stored_value).strip()
        case _:
            data = str(stored_value)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(blob)
    return JsonResponse({'length': len(plaintext)}, status=200)


def store_update_itineraries(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:update_itineraries', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("itineraries/update", update_itineraries, name="itineraries-update"),
    path("itineraries/update/draft", store_update_itineraries, name="itineraries-update-draft"),
]
