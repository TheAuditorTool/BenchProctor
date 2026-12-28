# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def reassign_departments(request):
    requested = request.GET.get('view', 'default')
    snapshot = request.META.get('HTTP_ACCEPT', '')
    data, segment_group, phrase = str(snapshot).partition('\x00')
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('view', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp
