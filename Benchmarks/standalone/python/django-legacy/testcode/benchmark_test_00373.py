# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from pydantic import create_model


def rate_kits(request, path_param):
    requested = request.GET.get('theme', 'light')
    piece = path_param
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    text_block = {'value': piece}
    data = text_block.get('value', '')
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Host-theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('__Host-session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp


urlpatterns = [
    path("kits/rate/<path:path_param>", rate_kits, name="kits-rate"),
]
