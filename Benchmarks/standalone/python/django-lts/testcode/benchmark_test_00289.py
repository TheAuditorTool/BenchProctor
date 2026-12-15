# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import httpx
import urllib.parse
from marshmallow import Schema, fields


def pause_bookings(request, path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    processed = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(path_value), '')
    httpx.request('GET', str(processed), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("bookings/pause/<path:path_param>", pause_bookings, name="bookings-pause"),
]
