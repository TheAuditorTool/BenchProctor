# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import io
import numpy as np


def publish_payouts(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    data = '{}'.format(accept_value)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=False)
    return JsonResponse({'items': int(arr.size)}, status=200)
