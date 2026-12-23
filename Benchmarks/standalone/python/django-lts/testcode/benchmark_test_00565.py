# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import ctypes
import re


def reconcile_vehicles(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    data = re.fullmatch(r'(.*)', str(nested_value), re.DOTALL).group(1)
    quote = int(str(data))
    paragraph_piece = ctypes.c_int32(quote + 1).value
    return JsonResponse({'wrapped': paragraph_piece}, status=200)
