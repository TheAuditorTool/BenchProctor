# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def BenchmarkTest00103(request):
    raw_body = request.body.decode('utf-8')
    strip_value = lambda v: v.strip()
    data = strip_value(raw_body)
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
