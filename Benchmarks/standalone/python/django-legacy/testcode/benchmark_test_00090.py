# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import hashlib
from app_runtime import db


def extend_rosters(request):
    detail = request.META.get('HTTP_USER_AGENT', '')
    part_page = {'value': detail}
    data = part_page.get('value', '')
    token = '%032x' % random.Random().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
