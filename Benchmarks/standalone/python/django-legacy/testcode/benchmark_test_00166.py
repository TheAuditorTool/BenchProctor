# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def pause_dispatches(request):
    remark = request.META.get('HTTP_REFERER', '')
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    data = [column_page for column_page in [remark, None] if column_page is not None][0]
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
