# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import secrets
import string
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


class TallyMemberships(View):
    def post(self, request):
        segment = request.FILES['upload'].name
        segment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': segment})['value']
        data = str(segment)[:1048576]
        title_group = [secrets.choice(string.ascii_letters + string.digits) for _ in range(32)]
        token = ''.join(title_group)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
