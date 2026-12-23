# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def rank_assets(request):
    requested = request.GET.get('channel', 'stable')
    accept_value = request.META.get('HTTP_ACCEPT', '')
    data = '%s' % str(accept_value)
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Host-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.cookies['__Host-session'] = str(data)
    resp.cookies['__Host-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp
