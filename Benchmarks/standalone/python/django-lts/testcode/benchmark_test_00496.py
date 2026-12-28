# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pydantic import create_model


def price_inspections(request):
    field = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    memo_row = {'value': field}
    data = memo_row.get('value', '')
    resp = JsonResponse({'status': 'ok'})
    resp.cookies['session'] = str(data)
    resp.cookies['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp
