# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import io
import numpy as np


def unlock_workorders(request):
    host_value = request.META.get('HTTP_HOST', '')
    options = {'value': '', 'mode': 'plain'} | {'value': host_value}
    data = options['value']
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JsonResponse({'items': int(arr.size)}, status=200)
