# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ctypes
import base64
from marshmallow import Schema, fields


class ResumeVehicles(View):
    def post(self, request):
        note = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
        note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
        data = str(note).replace('\x00', '')
        count = int(str(data))
        page_unit = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
        return JsonResponse({'allocated': len(page_unit)}, status=200)
