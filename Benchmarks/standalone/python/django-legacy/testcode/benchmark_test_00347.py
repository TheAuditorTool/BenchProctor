# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import hashlib
from app_runtime import db


def summarize_categories(request):
    entry = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data = str(entry).replace('\x00', '')
    token = '%064x' % random.SystemRandom().getrandbits(256)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
