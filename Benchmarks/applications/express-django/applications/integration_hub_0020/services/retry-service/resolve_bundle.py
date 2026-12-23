# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import numpy as np


@csrf_exempt
def resolve_bundle(request):
    note = request.body.decode('utf-8')
    parts = []
    for token in str(note).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    arr = np.array(json.loads(str(handshake)))
    return JsonResponse({'items': int(arr.size)}, status=200)
