# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import string
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def collect_page(entry):
    def derive_extent():
        return entry.strip()
    return derive_extent

def publish_subscriptions(request):
    sheet_piece = request.FILES['upload'].name
    sheet_piece = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sheet_piece})['value']
    page = collect_page(sheet_piece)
    data = page()
    tile = list(string.ascii_letters + string.digits)
    random.shuffle(tile)
    token = ''.join(tile[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
