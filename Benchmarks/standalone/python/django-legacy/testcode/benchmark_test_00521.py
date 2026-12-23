# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model


def reschedule_trips(request, path_param):
    notice = path_param
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    data = '{}'.format(notice)
    requested = request.GET.get('theme', 'light')
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp
