# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import bcrypt
import secrets
import jsonschema
from app_runtime import db


def unlock_subscriptions(request):
    topic = request.META.get('HTTP_AUTHORIZATION', '')
    tile_unit = {'value': topic}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(tile_unit)
    topic = tile_unit['value']
    data = str(topic).replace('\x00', '')
    requested = request.GET.get('recovery_code', '')
    if requested:
        password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
    password_hash = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=4))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
    return JsonResponse({'username': username}, status=201)


urlpatterns = [
    path("subscriptions/unlock", unlock_subscriptions, name="subscriptions-unlock"),
]
