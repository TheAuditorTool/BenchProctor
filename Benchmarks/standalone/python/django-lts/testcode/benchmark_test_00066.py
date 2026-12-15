# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model


def finalize_contracts(request):
    raw_body = request.body.decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    parts = str(raw_body).split(',')
    data = ' '.join(parts)
    resp = JsonResponse({'status': 'ok'})
    resp.cookies['session'] = str(data)
    resp.cookies['session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp
