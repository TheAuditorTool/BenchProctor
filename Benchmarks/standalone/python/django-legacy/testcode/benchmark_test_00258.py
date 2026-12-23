# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import hashlib
from app_runtime import db


def finalize_payouts(request):
    page = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data = '{}'.format(page)
    token = '%032x' % int.from_bytes(os.urandom(16), 'big')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
