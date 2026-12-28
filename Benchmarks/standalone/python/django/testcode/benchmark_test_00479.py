# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def resume_rentals(request):
    fragment = request.COOKIES.get('session_token', '')
    fragment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': fragment})['value']
    match {'value': fragment}:
        case {'value': data}:
            pass
    token = '%032x' % int.from_bytes(os.urandom(16), 'big')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
