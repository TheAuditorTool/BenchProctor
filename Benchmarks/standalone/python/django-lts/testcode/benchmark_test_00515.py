# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import functools
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def reopen_allocations(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
    assemble = functools.partial(''.join, [str(auth_header)])
    data = assemble()
    token = '%06d' % int(random.random() * 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
