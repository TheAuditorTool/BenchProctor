# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def transfer_agreements(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': header_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    header_value = _request_doc['value']
    data = ' '.join(str(header_value).split())
    resp = JsonResponse({'status': 'ok'})
    resp.cookies['__Secure-session'] = str(data)
    resp.cookies['__Secure-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp
