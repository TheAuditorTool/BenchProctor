# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import string
import hashlib
from app_runtime import db


def confirm_contracts(request, path_param):
    path_value = path_param
    data = ','.join(map(str.strip, str(path_value).split(',')))
    pool = list(string.ascii_letters + string.digits)
    random.shuffle(pool)
    token = ''.join(pool[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
