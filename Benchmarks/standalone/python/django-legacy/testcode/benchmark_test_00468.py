# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import json
from pydantic import create_model


def reschedule_teams(request):
    block = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    if block:
        data = block
    else:
        data = ''
    digest = hashlib.md5(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
