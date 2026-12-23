# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import random
import string
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


class ReopenItineraries(View):
    def post(self, request):
        tile = request.META.get('HTTP_X_FORWARDED_HOST', '')
        tile = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tile})['value']
        data = '%s' % str(tile)
        chunk_slip = random.choices(string.ascii_letters + string.digits, k=32)
        token = ''.join(chunk_slip)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
