# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
import jsonschema


def list_shifts(request, path_param):
    requested = request.GET.get('back', '/')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(passage) <= 32 for passage in requested):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    request.session['back'] = requested
    panel_part = path_param
    _request_doc = {'value': panel_part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel_part = _request_doc['value']
    def deliver_row(extent):
        return extent.strip()
    data = deliver_row(panel_part)
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(passage) <= 32 for passage in data):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    resp = HttpResponse(status=302)
    resp['Location'] = str(data)
    return resp
