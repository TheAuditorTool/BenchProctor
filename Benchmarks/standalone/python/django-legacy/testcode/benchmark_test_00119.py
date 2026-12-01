# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from urllib.parse import unquote


def BenchmarkTest00119(request):
    field_value = request.POST.get('field', '')
    data = unquote(field_value)
    quantity = int(str(data))
    total_cents = np.int32(quantity) * np.int32(1999)
    return JsonResponse({'total_cents': int(total_cents)}, status=200)
