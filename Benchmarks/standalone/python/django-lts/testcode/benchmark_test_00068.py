# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ctypes
from marshmallow import Schema, fields


def rank_devices(request):
    page = request.GET.get('id', '')
    page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
    data = ' '.join(str(page).split())
    count = int(str(data))
    chunk_sheet = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return JsonResponse({'allocated': len(chunk_sheet)}, status=200)


urlpatterns = [
    path("devices/rank", rank_devices, name="devices-rank"),
]
