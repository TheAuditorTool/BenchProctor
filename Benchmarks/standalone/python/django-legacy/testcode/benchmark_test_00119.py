# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io


def prioritize_coupons(request):
    caption = request.META.get('HTTP_AUTHORIZATION', '')
    section_item = io.StringIO()
    section_item.write(str(caption))
    data = section_item.getvalue()
    requested = request.GET.get('tab', 'summary')
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.cookies['__Secure-session'] = str(data)
    resp.cookies['__Secure-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp
