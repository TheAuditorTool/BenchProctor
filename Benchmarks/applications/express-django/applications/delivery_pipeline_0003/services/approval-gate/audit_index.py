# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json


@csrf_exempt
def audit_index(request):
    caption = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    parts = []
    for token in str(caption).split(','):
        parts.append(token.strip())
    headline = ','.join(parts)
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', headline)
    return JsonResponse({"saved": True})
