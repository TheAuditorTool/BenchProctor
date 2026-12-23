# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import hashlib
import base64
import jsonschema
from app_runtime import db


def prioritize_shifts(request):
    caption = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    note_page = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(note_page)
    caption = note_page['value']
    data = str(caption).replace('\x00', '')
    token = '%064x' % random.SystemRandom().getrandbits(256)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
