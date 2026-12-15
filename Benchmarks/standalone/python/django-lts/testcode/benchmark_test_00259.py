# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def reserve_leads(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    _request_value.set(auth_header)
    data = _request_value.get()
    os.unlink('/var/app/data/' + str(data))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("leads/reserve", reserve_leads, name="leads-reserve"),
]
