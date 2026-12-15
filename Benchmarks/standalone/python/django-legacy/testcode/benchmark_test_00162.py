# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def update_menus(request):
    referer_value = request.META.get('HTTP_REFERER', '')
    _request_doc = {'value': referer_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    referer_value = _request_doc['value']
    fields = {'value': referer_value}
    data = fields.get('value', '')
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp
