# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import hashlib
from app_runtime import db


def approve_facilities(request, path_param):
    segment = path_param
    caption_record = 'json' if str(segment).lstrip().startswith('{') else 'text'
    match caption_record:
        case 'json':
            data = str(segment).strip()
        case _:
            data = str(segment)
    token = '%06d' % int(random.random() * 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
