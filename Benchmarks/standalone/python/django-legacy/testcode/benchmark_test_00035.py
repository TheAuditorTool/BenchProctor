# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def reconcile_clinics(request):
    page = request.POST.get('field', '')
    _request_doc = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page = _request_doc['value']
    data = '{}'.format(page)
    requested = request.GET.get('tab', 'summary')
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Secure-tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp
