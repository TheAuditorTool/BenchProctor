# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import uuid
import json
import hashlib
import jsonschema
from app_runtime import db


class SuspendWorkorders(View):
    def post(self, request):
        json_value = json.loads(request.body or b'{}').get('payload', '')
        _request_doc = {'value': json_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        json_value = _request_doc['value']
        token = uuid.uuid4().hex
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(json_value), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
