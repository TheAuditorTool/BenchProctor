# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def rank_suppliers(request):
    forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
    data = str(forwarded_ip)[:1048576]
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp
