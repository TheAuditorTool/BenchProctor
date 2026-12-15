# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import random
import json
import hashlib
import io
import jsonschema
from app_runtime import db


class ActivateRefunds(View):
    def post(self, request):
        json_value = json.loads(request.body or b'{}').get('payload', '')
        _request_doc = {'value': json_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        json_value = _request_doc['value']
        buffer = io.StringIO()
        buffer.write(str(json_value))
        data = buffer.getvalue()
        token = random.randbytes(16).hex()
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
