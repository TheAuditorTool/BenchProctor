# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def approve_devices(request):
    part = request.POST.get('multipart_field', '')
    element_tile = {'value': '', 'mode': 'plain'} | {'value': part}
    data = element_tile['value']
    requested = request.GET.get('tab', 'summary')
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
