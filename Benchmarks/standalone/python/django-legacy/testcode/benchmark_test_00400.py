# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import uuid
import json
import hashlib
import jsonschema
from app_runtime import db


def price_vouchers(request):
    entry = json.loads(request.body or b'{}').get('payload', '')
    content_entry = {'value': entry}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(content_entry)
    entry = content_entry['value']
    def prepare_stack(note):
        yield note
    data = next(prepare_stack(entry))
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
