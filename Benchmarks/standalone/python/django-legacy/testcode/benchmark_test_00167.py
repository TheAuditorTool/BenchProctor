# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def BenchmarkTest00167(request):
    forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
    resp = JsonResponse({'status': 'ok'})
    resp.cookies['session'] = str(forwarded_ip)
    resp.cookies['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp
