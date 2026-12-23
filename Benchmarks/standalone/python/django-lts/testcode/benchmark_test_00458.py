# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import hashlib
import jsonschema
from app_runtime import db


def approve_vendors(request):
    draft = request.META.get('HTTP_REFERER', '')
    _request_doc = {'value': draft}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    draft = _request_doc['value']
    data = '{}'.format(draft)
    token = random.SystemRandom().randbytes(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
