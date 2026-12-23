# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np


def reserve_contracts(request):
    title = request.META.get('HTTP_USER_AGENT', '')
    title_block = int(str(title))
    chunk = np.int32(title_block) * np.int32(1999)
    return JsonResponse({'total_cents': int(chunk)}, status=200)
