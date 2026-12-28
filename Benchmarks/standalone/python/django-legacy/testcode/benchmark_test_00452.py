# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import json
from pydantic import create_model


def estimate_vendors(request):
    summary = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    if summary:
        data = summary
    else:
        data = ''
    digest = hashlib.sha256(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
