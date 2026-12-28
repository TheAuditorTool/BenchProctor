# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import base64
import hashlib
from app_runtime import db


def show_seasons(request):
    quote = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data = ','.join(map(str.strip, str(quote).split(',')))
    token = base64.urlsafe_b64encode(os.urandom(24)).decode()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
