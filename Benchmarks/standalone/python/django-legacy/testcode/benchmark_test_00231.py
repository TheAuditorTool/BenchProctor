# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import random
import string
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


class PauseCategories(View):
    def post(self, request):
        slot = request.META.get('HTTP_X_FORWARDED_HOST', '')
        slot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': slot})['value']
        data = ' '.join(str(slot).split())
        extent_record = list(string.ascii_letters + string.digits)
        random.shuffle(extent_record)
        token = ''.join(extent_record[:32])
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
