# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import string
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def detail_leases(request):
    page = request.META.get('HTTP_X_FORWARDED_HOST', '')
    page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
    data = page if page else 'default'
    tile_unit = list(string.ascii_letters + string.digits)
    random.shuffle(tile_unit)
    token = ''.join(tile_unit[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
