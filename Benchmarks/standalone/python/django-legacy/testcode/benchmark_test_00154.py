# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io


def summarize_orders(request):
    part = request.META.get('HTTP_AUTHORIZATION', '')
    chunk_extent = io.StringIO()
    chunk_extent.write(str(part))
    data = chunk_extent.getvalue()
    requested = request.GET.get('tab', 'summary')
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.cookies['session'] = str(data)
    resp.cookies['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp
