# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.http import HttpResponse
import jsonschema


def close_visits(request, path_param):
    row = path_param
    sample_strip = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(sample_strip)
    row = sample_strip['value']
    tile = str(row).split(',')
    data = ' '.join(tile)
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(entry) <= 32 for entry in data):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    resp = HttpResponse()
    resp['Refresh'] = '0; url=' + str(data)
    return resp


urlpatterns = [
    path("visits/close/<path:path_param>", close_visits, name="visits-close"),
]
