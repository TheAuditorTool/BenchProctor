# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import string
import hashlib
import jsonschema
from app_runtime import db


def extend_rosters(request):
    field_value = request.POST.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    data = str(field_value).replace('\x00', '')
    pool = list(string.ascii_letters + string.digits)
    random.SystemRandom().shuffle(pool)
    token = ''.join(pool[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
