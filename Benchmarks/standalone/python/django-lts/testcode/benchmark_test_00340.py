# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model


def update_partners(request, path_param):
    requested = request.GET.get('tab', 'summary')
    field = path_param
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    def rework_block(row_slip):
        yield row_slip
    data = next(rework_block(field))
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Secure-tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.cookies['session'] = str(data)
    resp.cookies['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp
