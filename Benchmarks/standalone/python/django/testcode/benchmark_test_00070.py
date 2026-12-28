# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
import jsonschema


def split_packages(request, path_param):
    requested = request.GET.get('back', '/')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(passage) <= 32 for passage in requested):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    request.session['back'] = requested
    sample_page = path_param
    _request_doc = {'value': sample_page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample_page = _request_doc['value']
    def deliver_row(card):
        return card.strip()
    data = deliver_row(sample_page)
    resp = HttpResponse(status=302)
    resp['Location'] = str(data)
    return resp
