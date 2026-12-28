# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import hashlib
from app_runtime import db


def lock_bids(request, path_param):
    segment = path_param
    text_panel = 'json' if str(segment).lstrip().startswith('{') else 'text'
    match text_panel:
        case 'json':
            data = str(segment).strip()
        case _:
            data = str(segment)
    token = '%06d' % (int.from_bytes(os.urandom(8), 'big') % 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
