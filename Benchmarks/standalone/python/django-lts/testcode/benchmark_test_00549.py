# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import json
import hashlib
import jsonschema
from app_runtime import db


def resume_payouts(request):
    fragment = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': fragment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    fragment = _request_doc['value']
    row_sheet = {'value': '', 'mode': 'plain'} | {'value': fragment}
    data = row_sheet['value']
    token = '%06d' % int(random.random() * 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
