# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse


def create_transfers(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    data = str(accept_value)[:1048576]
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp


urlpatterns = [
    path("transfers/create", create_transfers, name="transfers-create"),
]
