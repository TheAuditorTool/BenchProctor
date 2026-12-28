# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import hashlib
import io
from marshmallow import Schema, fields
from app_runtime import db


def confirm_reservations(request):
    tile = request.META.get('HTTP_X_FORWARDED_HOST', '')
    tile = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tile})['value']
    memo_stack = io.StringIO()
    memo_stack.write(str(tile))
    data = memo_stack.getvalue()
    token = '%032x' % random.SystemRandom().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
