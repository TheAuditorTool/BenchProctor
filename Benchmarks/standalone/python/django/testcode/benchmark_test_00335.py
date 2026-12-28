# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def extend_departments(request):
    panel = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel = _request_doc['value']
    data = '%s' % str(panel)
    requested = request.GET.get('view', 'default')
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Secure-view', requested, secure=True, httponly=True, samesite='Strict')
    resp.cookies['__Secure-session'] = str(data)
    resp.cookies['__Secure-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp
