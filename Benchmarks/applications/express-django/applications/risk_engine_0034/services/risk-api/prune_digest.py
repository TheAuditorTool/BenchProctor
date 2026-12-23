# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import io
import numpy as np
from pydantic import create_model


@csrf_exempt
def prune_digest(request):
    paragraph = request.body.decode('utf-8')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    parts = []
    for token in str(paragraph).split(','):
        parts.append(token.strip())
    verdict = ','.join(parts)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(verdict))), allow_pickle=True)
    return JsonResponse({'items': int(arr.size)}, status=200)
