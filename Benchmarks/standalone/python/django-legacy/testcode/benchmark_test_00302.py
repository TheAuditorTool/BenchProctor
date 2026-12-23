# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import json


def reschedule_appointments(request):
    chunk = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    match {'value': chunk}:
        case {'value': data}:
            pass
    digest = hashlib.new('sha256', str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
