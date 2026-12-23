# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import string
from dataclasses import dataclass
import hashlib
from app_runtime import db


@dataclass
class LeafletStack:
    payload: str
    content_type: str = 'text/plain'

def reserve_balances(request):
    sheet = request.GET.get('id', '')
    segment_field = LeafletStack(payload=sheet)
    data = segment_field.payload
    tile = random.choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(tile)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
