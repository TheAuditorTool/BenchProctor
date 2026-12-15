# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import secrets
import string
import json
import hashlib
import io
import jsonschema
from app_runtime import db


class EstimatePortfolios(View):
    def post(self, request):
        graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        _request_doc = {'value': graphql_var}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        graphql_var = _request_doc['value']
        buffer = io.StringIO()
        buffer.write(str(graphql_var))
        data = buffer.getvalue()
        chars = [secrets.choice(string.ascii_letters + string.digits) for _ in range(32)]
        token = ''.join(chars)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
