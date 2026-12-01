# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def BenchmarkTest00025(request):
    raw_body = request.body.decode('utf-8')
    data = '%s' % str(raw_body)
    resp = JsonResponse({'status': 'ok'})
    resp.cookies['session'] = str(data)
    resp.cookies['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp
