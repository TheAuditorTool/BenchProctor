# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import random
from dataclasses import dataclass
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

class ConfirmCoupons(View):
    def post(self, request):
        tag_value = (request.POST.getlist('tags') or [''])[0]
        tag_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tag_value})['value']
        form = FormData(payload=tag_value)
        data = form.payload
        token = '%032x' % random.getrandbits(128)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
