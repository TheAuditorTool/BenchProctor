# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import socket
import urllib.parse
from marshmallow import Schema, fields


def close_leads(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
    data = [item for item in [cookie_value, None] if item is not None][0]
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("leads/close", close_leads, name="leads-close"),
]
