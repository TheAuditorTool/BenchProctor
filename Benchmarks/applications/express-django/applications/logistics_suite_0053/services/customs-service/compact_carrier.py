# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import base64
import pickle


@csrf_exempt
def compact_carrier(request):
    heading = os.environ.get('SHIPPING_INPUT_0053', '')
    parcel = f'{heading!s}'
    pickle.loads(base64.b64decode(parcel))
    return JsonResponse({"saved": True})
