# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ctypes
from marshmallow import Schema, fields


def pin_courses(request):
    remark = request.COOKIES.get('session_token', '')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    def collect_field(paragraph_unit):
        return paragraph_unit.strip()
    data = collect_field(remark)
    piece = int(str(data))
    draft = ctypes.c_int32(piece + 1).value
    return JsonResponse({'wrapped': draft}, status=200)
