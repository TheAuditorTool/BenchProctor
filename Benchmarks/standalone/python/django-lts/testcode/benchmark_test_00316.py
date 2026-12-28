# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model


def cancel_venues(request, path_param):
    requested = request.GET.get('tab', 'summary')
    snapshot = path_param
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    def condense_strip(subject_batch):
        yield subject_batch
    data = next(condense_strip(snapshot))
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Secure-tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.cookies['__Secure-session'] = str(data)
    resp.cookies['__Secure-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp
