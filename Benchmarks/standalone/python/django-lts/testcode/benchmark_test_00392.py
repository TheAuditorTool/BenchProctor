# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def cancel_jobs(request):
    record = request.META.get('HTTP_ACCEPT', '')
    data = ','.join(map(str.strip, str(record).split(',')))
    requested = request.GET.get('view', 'default')
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('view', requested, secure=True, httponly=True, samesite='Strict')
    resp.cookies['session'] = str(data)
    resp.cookies['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp
