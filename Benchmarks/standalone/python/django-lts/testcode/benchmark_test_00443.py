# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import random
import json
import hashlib
import jsonschema
from app_runtime import db


class MergeRentals(View):
    def post(self, request):
        snapshot = json.loads(request.body or b'{}').get('payload', '')
        _request_doc = {'value': snapshot}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        snapshot = _request_doc['value']
        adapt_item = lambda quote_page: quote_page.strip()
        data = adapt_item(snapshot)
        token = '%032x' % random.Random().getrandbits(128)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
