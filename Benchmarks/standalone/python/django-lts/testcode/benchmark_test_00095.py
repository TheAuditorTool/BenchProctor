# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ctypes
from marshmallow import Schema, fields


def tally_claims(request):
    tile = request.META.get('HTTP_ORIGIN', '')
    tile = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tile})['value']
    data = f'{tile!s}'
    memo_sheet = int(str(data))
    draft = ctypes.c_int32(memo_sheet + 1).value
    return JsonResponse({'wrapped': draft}, status=200)
