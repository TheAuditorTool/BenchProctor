# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model


def archive_discounts(request, path_param):
    strip = path_param
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    data = '{}'.format(strip)
    requested = request.GET.get('theme', 'light')
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('__Secure-session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
