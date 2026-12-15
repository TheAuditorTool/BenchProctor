# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import HttpResponse
from marshmallow import Schema, fields
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def settle_tours(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
    _request_value.set(auth_header)
    data = _request_value.get()
    return HttpResponse(status=302, headers={'Location': str(data)})


urlpatterns = [
    path("tours/settle", settle_tours, name="tours-settle"),
]
