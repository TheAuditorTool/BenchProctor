# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import uuid
import json
import hashlib
from pydantic import create_model
from app_runtime import db


def lock_reservations(request):
    tile = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    section_unit = str(tile).split(',')
    data = ' '.join(section_unit)
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
