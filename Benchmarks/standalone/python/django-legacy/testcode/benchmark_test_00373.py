# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import socket
import urllib.parse
from marshmallow import Schema, fields


def review_payments(request, path_param):
    note = path_param
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    section_lot = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    note = section_lot.get(str(note), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as chunk:
        chunk.sendto(b'ping', (urllib.parse.urlparse(str(note)).hostname, 80))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("payments/review/<path:path_param>", review_payments, name="payments-review"),
]
