# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def update_reviews(request):
    requested = request.GET.get('channel', 'stable')
    accept_value = request.META.get('HTTP_ACCEPT', '')
    if accept_value:
        data = accept_value
    else:
        data = ''
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Secure-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
