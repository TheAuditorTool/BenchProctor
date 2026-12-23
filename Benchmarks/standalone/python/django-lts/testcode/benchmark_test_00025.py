# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def track_reviews(request):
    requested = request.GET.get('locale', 'en_US')
    piece = request.META.get('HTTP_USER_AGENT', '')
    _request_doc = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    piece = _request_doc['value']
    draft_strip = 'json' if str(piece).lstrip().startswith('{') else 'text'
    match draft_strip:
        case 'json':
            data = str(piece).strip()
        case _:
            data = str(piece)
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Host-locale', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp
