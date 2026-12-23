# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import string
from dataclasses import dataclass
import hashlib
from app_runtime import db


@dataclass
class LedgerColumn:
    payload: str
    content_type: str = 'text/plain'

def settle_installments(request):
    tile = request.GET.get('id', '')
    outline_strip = LedgerColumn(payload=tile)
    data = outline_strip.payload
    sheet = random.SystemRandom().choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(sheet)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
