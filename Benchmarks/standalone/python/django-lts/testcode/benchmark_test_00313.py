# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ctypes
from marshmallow import Schema, fields


def detail_prices(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
    def normalize(value):
        return value.strip()
    data = normalize(cookie_value)
    count = int(str(data))
    records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return JsonResponse({'allocated': len(records)}, status=200)
