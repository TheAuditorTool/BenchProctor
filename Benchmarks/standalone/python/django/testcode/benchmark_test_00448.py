# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import socket
import urllib.parse
from marshmallow import Schema, fields
from app_runtime import db


def reserve_assets(request):
    requested = request.GET.get('section', 'catalog')
    card = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    requested = card.get(str(requested), 'https://status.pycdn.io/health')
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('section=' + str(requested),))
    subject_lot = request.body.decode('utf-8')
    subject_lot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject_lot})['value']
    data = str(subject_lot)[:1048576]
    quote = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    quote.close()
    return JsonResponse({"saved": True})
