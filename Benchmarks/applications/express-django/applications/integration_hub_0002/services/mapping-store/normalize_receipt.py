# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def normalize_receipt(request):
    phrase = request.body.decode('utf-8')
    pending = list(str(phrase).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    handshake = ','.join(collected)
    parsed = json.JSONDecoder().decode(str(handshake))
    return JsonResponse({'parsed': str(parsed)}, status=200)
