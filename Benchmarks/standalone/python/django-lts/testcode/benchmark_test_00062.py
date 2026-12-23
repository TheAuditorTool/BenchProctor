# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import functools
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def price_clinics(request):
    text = request.POST.get('multipart_field', '')
    text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': text})['value']
    entry_record = functools.partial(''.join, [str(text)])
    data = entry_record()
    token = '%032x' % random.getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
