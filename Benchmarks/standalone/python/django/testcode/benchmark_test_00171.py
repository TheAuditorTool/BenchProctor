# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import jwt
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def approve_departments(request):
    cookie_value = request.COOKIES.get('session_token', '')
    _request_value.set(cookie_value)
    data = _request_value.get()
    with open('/etc/app/keys/issuer.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)


urlpatterns = [
    path("departments/approve", approve_departments, name="departments-approve"),
]
