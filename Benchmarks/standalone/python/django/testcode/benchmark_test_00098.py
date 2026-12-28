# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def show_products(request):
    summary = request.META.get('HTTP_USER_AGENT', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    data = '%s' % str(summary)
    requested = request.GET.get('channel', 'stable')
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Host-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp
