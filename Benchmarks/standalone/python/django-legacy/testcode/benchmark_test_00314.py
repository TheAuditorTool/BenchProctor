# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64


def rate_segments(request):
    requested = request.GET.get('channel', 'stable')
    topic = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    data, card_block, chunk = str(topic).partition('\x00')
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Secure-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.cookies['session'] = str(data)
    resp.cookies['session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp
