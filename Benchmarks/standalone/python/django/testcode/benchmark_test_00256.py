# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import string
import hashlib
from app_runtime import db


def summarize_registrations(request):
    page = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    outline_part = {'value': page}
    data = outline_part.get('value', '')
    element = random.SystemRandom().choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(element)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
