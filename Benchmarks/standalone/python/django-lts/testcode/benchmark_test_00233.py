# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import secrets
import json
import hashlib
import jsonschema
from app_runtime import db


class FinalizeRewards(View):
    def post(self, request):
        title = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        _request_doc = {'value': title}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        title = _request_doc['value']
        memo_row = {'value': '', 'mode': 'plain'} | {'value': title}
        data = memo_row['value']
        token = '%06d' % secrets.randbelow(1_000_000)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
