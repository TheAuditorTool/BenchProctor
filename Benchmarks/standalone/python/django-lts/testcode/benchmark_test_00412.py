# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import requests
from marshmallow import Schema, fields


def split_customers(request):
    requested = request.GET.get('topic', 'status')
    piece = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    requested = piece.get(str(requested), 'https://status.pycdn.io/health')
    piece_page = request.COOKIES.get('session_token', '')
    piece_page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': piece_page})['value']
    def condense_strip(caption):
        yield caption
    data = next(condense_strip(piece_page))
    requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True, "topic": requested})


urlpatterns = [
    path("customers/split", split_customers, name="customers-split"),
]
