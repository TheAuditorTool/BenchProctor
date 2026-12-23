# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def batch_portfolios(request):
    entry = request.POST.get('multipart_field', '')
    detail_piece = {'value': '', 'mode': 'plain'} | {'value': entry}
    data = detail_piece['value']
    requested = request.GET.get('tab', 'summary')
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp
