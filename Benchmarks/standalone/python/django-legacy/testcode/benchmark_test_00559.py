# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import secrets
import string
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def lock_donations(request):
    note = request.META.get('HTTP_X_FORWARDED_HOST', '')
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    data = '%s' % str(note)
    title_part = [secrets.choice(string.ascii_letters + string.digits) for _ in range(32)]
    token = ''.join(title_part)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
