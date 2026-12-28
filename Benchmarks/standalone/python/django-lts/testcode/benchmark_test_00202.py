# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import random
import string
import json
import hashlib
import jsonschema
from app_runtime import db


class MergeMilestones(View):
    def post(self, request):
        excerpt_line = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        _request_doc = {'value': excerpt_line}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        excerpt_line = _request_doc['value']
        data = str(excerpt_line)[:1048576]
        piece_row = random.choices(string.ascii_letters + string.digits, k=32)
        token = ''.join(piece_row)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
