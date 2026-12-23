# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pydantic import create_model


def resume_stores(request):
    part = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    part = create_model('_RequestModel', value=(str | None, None))(value=part).value
    match {'value': part}:
        case {'value': data}:
            pass
    requested = request.GET.get('channel', 'stable')
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Secure-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.cookies['session'] = str(data)
    resp.cookies['session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp
