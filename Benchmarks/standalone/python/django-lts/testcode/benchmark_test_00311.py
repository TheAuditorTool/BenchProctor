# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ctypes
from marshmallow import Schema, fields


def finalize_addresses(request):
    origin_value = request.META.get('HTTP_ORIGIN', '')
    origin_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': origin_value})['value']
    strip_value = lambda v: v.strip()
    data = strip_value(origin_value)
    requested = int(str(data))
    wrapped = ctypes.c_int32(requested + 1).value
    return JsonResponse({'wrapped': wrapped}, status=200)


urlpatterns = [
    path("addresses/finalize", finalize_addresses, name="addresses-finalize"),
]
