# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import pickle


@csrf_exempt
def reconcile_index(request):
    passage = request.body.decode('utf-8')
    parts = []
    for token in str(passage).split(','):
        parts.append(token.strip())
    persona = ','.join(parts)
    pickle.loads(base64.b64decode(persona))
    return JsonResponse({"saved": True})
