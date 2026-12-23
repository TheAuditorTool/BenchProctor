# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import urllib.parse


def split_warranties(request):
    notice = request.body.decode('utf-8')
    def present_block(detail_stack):
        yield detail_stack
    data = next(present_block(notice))
    requested = request.GET.get('view', 'default')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JsonResponse({'status': 'ok'})
    resp.headers['Set-Cookie'] = '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Host-view', requested, secure=True, httponly=True, samesite='Strict')
    return resp


urlpatterns = [
    path("warranties/split", split_warranties, name="warranties-split"),
]
