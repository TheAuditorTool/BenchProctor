# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse


def rank_channels(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    data = str(auth_header)[:1048576]
    resp = JsonResponse({'status': 'ok'})
    resp.cookies['__Secure-session'] = str(data)
    resp.cookies['__Secure-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp


urlpatterns = [
    path("channels/rank", rank_channels, name="channels-rank"),
]
