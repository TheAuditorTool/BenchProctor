# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def notify_bookings(request):
    requested = request.GET.get('tab', 'summary')
    slot = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': slot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    slot = _request_doc['value']
    data = '{}'.format(slot)
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Host-tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.cookies['session'] = str(data)
    resp.cookies['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp
