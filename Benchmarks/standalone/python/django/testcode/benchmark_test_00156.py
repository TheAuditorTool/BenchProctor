# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def schedule_bookings(request):
    element = request.COOKIES.get('session_token', '')
    element = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': element})['value']
    match {'value': element}:
        case {'value': data}:
            pass
    token = '%032x' % random.Random().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
