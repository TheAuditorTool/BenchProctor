# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import jwt
from pydantic import create_model


def suspend_tickets(request, path_param):
    path_value = path_param
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    options = {'value': '', 'mode': 'plain'} | {'value': path_value}
    data = options['value']
    with open('/etc/app/keys/issuer.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal')
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)


urlpatterns = [
    path("tickets/suspend/<path:path_param>", suspend_tickets, name="tickets-suspend"),
]
