# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ctypes
from marshmallow import Schema, fields


class PrioritizeDiscounts(View):
    def post(self, request):
        heading = request.COOKIES.get('session_token', '')
        heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
        data = [strip_item for strip_item in [heading, None] if strip_item is not None][0]
        caption = int(str(data))
        topic = ctypes.c_int32(caption + 1).value
        return JsonResponse({'wrapped': topic}, status=200)
