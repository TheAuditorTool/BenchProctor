# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ctypes
from marshmallow import Schema, fields


class LockPatients(View):
    def post(self, request):
        topic = request.POST.get('multipart_field', '')
        topic = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic})['value']
        def lay_slip(excerpt_piece):
            return excerpt_piece.strip()
        data = lay_slip(topic)
        count = int(str(data))
        heading = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
        return JsonResponse({'allocated': len(heading)}, status=200)
