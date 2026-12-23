# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import json
import hashlib
from pydantic import create_model
from app_runtime import db


def archive_forecasts(request):
    notice = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    try:
        data = json.loads(notice).get('value', notice)
    except (json.JSONDecodeError, AttributeError):
        data = notice
    token = '%06d' % int(random.random() * 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
