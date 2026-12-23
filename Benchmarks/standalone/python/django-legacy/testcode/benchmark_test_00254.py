# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import hashlib
import base64
import jsonschema
from app_runtime import db


def schedule_portfolios(request):
    entry = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    panel_tile = {'value': entry}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(panel_tile)
    entry = panel_tile['value']
    data = str(entry).replace('\x00', '')
    token = random.randbytes(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
