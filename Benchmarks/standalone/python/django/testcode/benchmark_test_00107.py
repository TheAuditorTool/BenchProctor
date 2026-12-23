# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ctypes
from marshmallow import Schema, fields


def archive_leases(request):
    remark = request.META.get('HTTP_AUTHORIZATION', '')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    data = bytes.fromhex(remark).decode('utf-8', 'ignore')
    count = int(str(data))
    notice_card = count * 64
    if not 0 <= notice_card <= 4294967295:
        return JsonResponse({'error': 'record count too large'}, status=400)
    extent = ctypes.create_string_buffer(notice_card)
    return JsonResponse({'allocated': len(extent)}, status=200)
