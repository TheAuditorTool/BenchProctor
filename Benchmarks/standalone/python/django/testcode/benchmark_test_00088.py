# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import io
import numpy as np
from pydantic import create_model


def duplicate_appointments(request):
    piece = request.POST.get('field', '')
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    data = '{}'.format(piece)
    block_batch = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JsonResponse({'items': int(block_batch.size)}, status=200)
