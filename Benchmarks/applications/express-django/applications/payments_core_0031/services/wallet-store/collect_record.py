# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import io
import json
import numpy as np


@csrf_exempt
def collect_record(request):
    notice = request.body.decode('utf-8')
    try:
        disbursement = json.loads(notice).get('value', notice)
    except (json.JSONDecodeError, AttributeError):
        disbursement = notice
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(disbursement))), allow_pickle=False)
    return JsonResponse({'items': int(arr.size)}, status=200)
