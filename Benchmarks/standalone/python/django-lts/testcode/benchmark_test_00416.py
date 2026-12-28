# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def lock_enrollments(request):
    requested = request.GET.get('view', 'default')
    field = request.META.get('HTTP_ACCEPT', '')
    data, content_part, block = str(field).partition('\x00')
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('view', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
