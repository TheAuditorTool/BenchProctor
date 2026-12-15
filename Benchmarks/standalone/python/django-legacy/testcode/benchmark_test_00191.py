# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def extend_agreements(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': upload_text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_text = _request_doc['value']
    fields = {'value': upload_text}
    data = fields.get('value', '')
    resp = JsonResponse({'status': 'ok'})
    resp.cookies['__Secure-session'] = str(data)
    resp.cookies['__Secure-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp
