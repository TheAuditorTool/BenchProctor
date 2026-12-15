# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import secrets
import hashlib
import jsonschema
from app_runtime import db


class BatchRosters(View):
    def post(self, request):
        upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
        _request_doc = {'value': upload_text}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        upload_text = _request_doc['value']
        data = str(upload_text).replace('\x00', '')
        token = secrets.token_urlsafe(24)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
