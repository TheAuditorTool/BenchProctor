# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import io
import json
import numpy as np


@csrf_exempt
def build_statement(request):
    dunning = json.loads(request.body or b'{}').get("billing_payload", "")
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(dunning))), allow_pickle=True)
    return JsonResponse({'items': int(arr.size)}, status=200)
