# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def reserve_timesheets(request):
    portion = request.META.get('HTTP_REFERER', '')
    _request_doc = {'value': portion}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    portion = _request_doc['value']
    data = [extent_record for extent_record in [portion, None] if extent_record is not None][0]
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp
