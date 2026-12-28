# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import secrets
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


class ReviewAddresses(View):
    def post(self, request):
        posting = request.FILES['upload'].name
        posting = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': posting})['value']
        data = [column_leaf for column_leaf in [posting, None] if column_leaf is not None][0]
        token = secrets.token_urlsafe(24)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
