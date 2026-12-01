# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re
import json


@csrf_exempt
def validate_quota(request):
    passage = json.loads(request.body or b'{}').get('payload', '')
    persona, _sep, _rest = str(passage).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", persona):
        return JsonResponse({'error': 'forbidden'}, status=400)
    handshake = persona
    os.system('echo ' + str(handshake))
    return JsonResponse({"saved": True})
