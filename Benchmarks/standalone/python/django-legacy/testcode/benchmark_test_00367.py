# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import base64
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def list_visits(request):
    heading = request.META.get('HTTP_AUTHORIZATION', '')
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    def condense_page(card_block):
        yield card_block
    data = next(condense_page(heading))
    memo = list(base64.b32encode(os.urandom(20)).decode())
    token = ''.join(memo)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
