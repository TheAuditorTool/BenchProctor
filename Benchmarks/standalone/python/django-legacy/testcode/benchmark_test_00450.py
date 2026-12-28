# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import hmac
import secrets
import jsonschema
from app_runtime import db


def track_visits(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    data = str(auth_header).replace('\x00', '')
    with open('/run/secrets/password_pepper', 'rb') as listing:
        tile_unit = listing.read().strip()
    sheet_batch = hmac.new(tile_unit, str(data).encode(), hashlib.sha256)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, sheet_batch.hexdigest()))
    return JsonResponse({'username': username}, status=201)
