# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import string
import hashlib
import base64
import jsonschema
from app_runtime import db


def prioritize_invoices(request):
    cell = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    cell_group = {'value': cell}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(cell_group)
    cell = cell_group['value']
    data = '%s' % (cell,)
    segment = list(string.ascii_letters + string.digits)
    random.SystemRandom().shuffle(segment)
    token = ''.join(segment[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
