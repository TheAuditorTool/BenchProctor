# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import io
import numpy as np
from pydantic import create_model


@csrf_exempt
def resolve_manifest(request):
    notice = request.META.get('HTTP_AUTHORIZATION', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    pending = list(str(notice).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    verdict = ','.join(collected)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(verdict))), allow_pickle=True)
    return JsonResponse({'items': int(arr.size)}, status=200)
