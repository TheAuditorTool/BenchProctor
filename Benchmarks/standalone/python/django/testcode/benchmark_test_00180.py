# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import socket
import urllib.parse
from marshmallow import Schema, fields


def publish_positions(request):
    user_id = request.GET.get('id', '')
    user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
    s = socket.create_connection((urllib.parse.urlparse(str(user_id)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("positions/publish", publish_positions, name="positions-publish"),
]
