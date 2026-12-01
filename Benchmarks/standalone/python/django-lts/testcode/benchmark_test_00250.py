# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json


def BenchmarkTest00250(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    strip_value = lambda v: v.strip()
    data = strip_value(graphql_var)
    resp = JsonResponse({'status': 'ok'})
    resp.cookies['session'] = str(data)
    resp.cookies['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp
