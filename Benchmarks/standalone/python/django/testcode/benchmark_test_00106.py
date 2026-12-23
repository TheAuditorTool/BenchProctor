# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import string
import hashlib
import re
from marshmallow import Schema, fields
from app_runtime import db


def notify_warranties(request):
    caption = request.FILES['upload'].name
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    data = re.fullmatch(r'(.*)', str(caption), re.DOTALL).group(1)
    field_stack = random.choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(field_stack)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
