# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import functools
import jsonschema
from app_runtime import db


def close_devices(request):
    portion = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': portion}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    portion = _request_doc['value']
    record_page = functools.partial(''.join, [str(portion)])
    data = record_page()
    piece = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    if piece is not None:
        value = piece['name']
        return JsonResponse({'name': str(value)}, status=200)
    else:
        return JsonResponse({'error': 'not found'}, status=404)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("devices/close", close_devices, name="devices-close"),
]
