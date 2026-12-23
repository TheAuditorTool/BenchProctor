# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import secrets
import hashlib
import base64
import jsonschema
from app_runtime import db


def lock_drivers(request):
    page = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    column_page = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(column_page)
    page = column_page['value']
    data = str(page).replace('\x00', '')
    token = secrets.token_bytes(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
