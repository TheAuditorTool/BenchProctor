# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ctypes
from marshmallow import Schema, fields


def reassign_workorders(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
    requested = int(str(cookie_value))
    wrapped = ctypes.c_int32(requested + 1).value
    return JsonResponse({'wrapped': wrapped}, status=200)


urlpatterns = [
    path("workorders/reassign", reassign_workorders, name="workorders-reassign"),
]
