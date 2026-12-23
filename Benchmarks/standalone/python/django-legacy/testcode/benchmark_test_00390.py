# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import random
import string
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def deliver_card(segment):
    def unfold_entry():
        return segment.strip()
    return unfold_entry

def activate_terms(request):
    fragment_stack = request.FILES['upload'].name
    fragment_stack = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': fragment_stack})['value']
    tile = deliver_card(fragment_stack)
    data = tile()
    paragraph = list(string.ascii_letters + string.digits)
    random.SystemRandom().shuffle(paragraph)
    token = ''.join(paragraph[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


urlpatterns = [
    path("terms/activate", activate_terms, name="terms-activate"),
]
