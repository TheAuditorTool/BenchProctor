# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ctypes
from marshmallow import Schema, fields


def notify_tenants(request):
    row = request.META.get('HTTP_AUTHORIZATION', '')
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    data = bytes.fromhex(row).decode('utf-8', 'ignore')
    count = int(str(data))
    clause_item = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return JsonResponse({'allocated': len(clause_item)}, status=200)
