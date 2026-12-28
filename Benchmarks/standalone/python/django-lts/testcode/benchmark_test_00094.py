# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import hashlib
import jsonschema
from app_runtime import db


def finalize_reservations(request):
    snapshot = request.META.get('HTTP_REFERER', '')
    _request_doc = {'value': snapshot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snapshot = _request_doc['value']
    data = snapshot if snapshot else 'default'
    token = '%06d' % (int.from_bytes(os.urandom(8), 'big') % 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
