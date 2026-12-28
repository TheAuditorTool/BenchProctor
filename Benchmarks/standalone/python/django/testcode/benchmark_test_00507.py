# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import functools
import ctypes
from marshmallow import Schema, fields


def submit_coupons(request):
    part = request.POST.get('multipart_field', '')
    part = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': part})['value']
    sheet_block = functools.partial(''.join, [str(part)])
    data = sheet_block()
    passage = int(str(data))
    piece = ctypes.c_int32(passage + 1).value
    return JsonResponse({'wrapped': piece}, status=200)


urlpatterns = [
    path("coupons/submit", submit_coupons, name="coupons-submit"),
]
