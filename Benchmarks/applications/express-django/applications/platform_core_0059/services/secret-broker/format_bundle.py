# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
import re


@csrf_exempt
def format_bundle(request):
    summary = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    parts = str(summary).split(',')
    handshake = ' '.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(handshake)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.system('echo ' + str(handshake))
    return JsonResponse({"saved": True})
