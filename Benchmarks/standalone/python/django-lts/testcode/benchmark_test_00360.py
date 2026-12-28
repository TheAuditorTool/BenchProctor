# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def plan_forecasts(request):
    phrase = request.META.get('HTTP_ACCEPT', '')
    data = ','.join(map(str.strip, str(phrase).split(',')))
    requested = request.GET.get('view', 'default')
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('view', requested, secure=True, httponly=True, samesite='Strict')
    resp.cookies['__Host-session'] = str(data)
    resp.cookies['__Host-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp
