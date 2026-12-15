# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import httpx
from marshmallow import Schema, fields


def detail_proposals(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
    strip_value = lambda v: v.strip()
    data = strip_value(cookie_value)
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("proposals/detail", detail_proposals, name="proposals-detail"),
]
