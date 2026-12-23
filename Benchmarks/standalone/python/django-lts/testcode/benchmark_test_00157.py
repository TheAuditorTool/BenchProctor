# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def detail_purchases(request):
    passage = request.POST.get('field', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    data, extent_line, record = str(passage).partition('\x00')
    requested = request.GET.get('locale', 'en_US')
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Secure-locale', requested, secure=True, httponly=True, samesite='Strict')
    resp.cookies['session'] = str(data)
    resp.cookies['session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp
