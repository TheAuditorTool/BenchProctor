# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def extend_teams(request):
    text = (request.POST.getlist('tags') or [''])[0]
    text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': text})['value']
    data = [notice_extent for notice_extent in [text, None] if notice_extent is not None][0]
    token = '%06d' % random.SystemRandom().randrange(1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
