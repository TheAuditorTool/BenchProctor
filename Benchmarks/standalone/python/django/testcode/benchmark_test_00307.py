# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


class ReopenPeriods(View):
    def post(self, request):
        phrase = request.META.get('HTTP_AUTHORIZATION', '')
        phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
        data = phrase if phrase else 'default'
        token = '%06d' % (int.from_bytes(os.urandom(8), 'big') % 1_000_000)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
