# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import socket
import urllib.parse
from marshmallow import Schema, fields


def estimate_badges(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
    match {'value': cookie_value}:
        case {'value': data}:
            pass
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    processed = destinations.get(str(data), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(processed)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("badges/estimate", estimate_badges, name="badges-estimate"),
]
