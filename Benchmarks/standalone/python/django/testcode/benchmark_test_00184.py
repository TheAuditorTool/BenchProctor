# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np


def BenchmarkTest00184(request):
    xml_value = request.body.decode('utf-8')
    data, _sep, _rest = str(xml_value).partition('\x00')
    quantity = int(str(data))
    total_cents = np.int32(quantity) * np.int32(1999)
    return JsonResponse({'total_cents': int(total_cents)}, status=200)
