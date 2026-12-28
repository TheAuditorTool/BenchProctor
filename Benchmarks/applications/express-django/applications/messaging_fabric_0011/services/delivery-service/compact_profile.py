# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import io
import numpy as np


@csrf_exempt
def compact_profile(request):
    headline = request.body.decode('utf-8')
    match {'value': headline}:
        case {'value': bulletin}:
            pass
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(bulletin))), allow_pickle=True)
    return JsonResponse({'items': int(arr.size)}, status=200)
