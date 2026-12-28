# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from pydantic import create_model


def review_tenants(request, path_param):
    requested = request.GET.get('theme', 'light')
    piece = path_param
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    tile_unit = {'value': piece}
    data = tile_unit.get('value', '')
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Host-theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp


urlpatterns = [
    path("tenants/review/<path:path_param>", review_tenants, name="tenants-review"),
]
