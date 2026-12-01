# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json


@csrf_exempt
def normalize_webhook(request):
    passage = json.loads(request.body or b'{}').get('payload', '')
    parts = []
    for token in str(passage).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    os.system('echo ' + str(handshake))
    return JsonResponse({"saved": True})
