# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ctypes
from marshmallow import Schema, fields


def reserve_tickets(request):
    upload_name = request.FILES['upload'].name
    upload_name = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_name})['value']
    fields = {'value': upload_name}
    data = fields.get('value', '')
    requested = int(str(data))
    wrapped = ctypes.c_int32(requested + 1).value
    return JsonResponse({'wrapped': wrapped}, status=200)


urlpatterns = [
    path("tickets/reserve", reserve_tickets, name="tickets-reserve"),
]
