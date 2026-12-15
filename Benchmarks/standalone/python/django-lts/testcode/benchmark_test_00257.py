# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import io
import numpy as np


def lock_projects(request):
    upload_name = request.FILES['upload'].name
    data = ' '.join(str(upload_name).split())
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=False)
    return JsonResponse({'items': int(arr.size)}, status=200)
