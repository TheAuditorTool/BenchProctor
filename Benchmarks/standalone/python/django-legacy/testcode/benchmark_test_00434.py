# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import hashlib
import jsonschema
from app_runtime import db


def archive_ratings(request):
    paragraph = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    extent_unit = str(paragraph).split(',')
    data = ' '.join(extent_unit)
    token = '%06d' % int(random.random() * 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
