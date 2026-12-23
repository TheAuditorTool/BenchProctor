# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import hashlib
from pydantic import create_model
from app_runtime import db


def extend_units(request):
    fragment = request.META.get('HTTP_HOST', '')
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    data = [chunk_sheet for chunk_sheet in [fragment, None] if chunk_sheet is not None][0]
    token = '%032x' % random.Random().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
