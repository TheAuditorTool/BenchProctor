# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import base64
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def tally_itineraries(request):
    page = request.META.get('HTTP_AUTHORIZATION', '')
    page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
    data = base64.b64decode(page).decode('utf-8', 'ignore')
    token = '%032x' % random.getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
