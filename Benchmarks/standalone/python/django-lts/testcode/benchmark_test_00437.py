# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pydantic import create_model


def close_vehicles(request):
    field = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    element_slip = {'value': field}
    data = element_slip.get('value', '')
    resp = JsonResponse({'status': 'ok'})
    resp.cookies['session'] = str(data)
    resp.cookies['session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp
