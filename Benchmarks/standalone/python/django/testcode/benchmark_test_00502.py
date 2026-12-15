# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import io
import numpy as np


def tally_inspections(request):
    cookie_value = request.COOKIES.get('session_token', '')
    data = ' '.join(str(cookie_value).split())
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JsonResponse({'items': int(arr.size)}, status=200)
