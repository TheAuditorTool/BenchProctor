# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def restore_leads(request):
    user_id = request.GET.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    if user_id:
        data = user_id
    else:
        data = ''
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Secure-session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
