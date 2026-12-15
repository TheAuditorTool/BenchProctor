# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from app_runtime import db


def unlock_timesheets(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:unlock_timesheets',)) or {'value': ''})['value']
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    nonce = os.urandom(12)
    ciphertext = nonce + ChaCha20Poly1305(key).encrypt(nonce, str(stored_value).encode(), None)
    return JsonResponse({'length': len(ciphertext)}, status=200)


def store_unlock_timesheets(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:unlock_timesheets', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("timesheets/unlock", unlock_timesheets, name="timesheets-unlock"),
    path("timesheets/unlock/draft", store_unlock_timesheets, name="timesheets-unlock-draft"),
]
