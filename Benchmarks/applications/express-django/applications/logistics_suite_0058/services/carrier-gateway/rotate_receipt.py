# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import numpy as np


@csrf_exempt
def rotate_receipt(request):
    phrase = request.META.get('HTTP_HOST', '')
    arr = np.array(json.loads(str(phrase)))
    return JsonResponse({'items': int(arr.size)}, status=200)
