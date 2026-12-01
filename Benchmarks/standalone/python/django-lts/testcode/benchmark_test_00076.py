# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def BenchmarkTest00076(request):
    referer_value = request.META.get('HTTP_REFERER', '')
    strip_value = lambda v: v.strip()
    data = strip_value(referer_value)
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp
