# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def BenchmarkTest00066(request):
    user_id = request.GET.get('id', '')
    strip_value = lambda v: v.strip()
    data = strip_value(user_id)
    resp = JsonResponse({'status': 'ok'})
    resp.cookies['session'] = str(data)
    resp.cookies['session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp
