# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import json
import hashlib
import jsonschema
from app_runtime import db


def settle_units(request):
    notice = json.loads(request.body or b'{}').get('payload', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    derive_row = lambda posting_field: posting_field.strip()
    data = derive_row(notice)
    token = '%032x' % int.from_bytes(os.urandom(16), 'big')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
