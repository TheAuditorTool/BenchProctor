# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import json
from pydantic import create_model


def pause_loans(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    data = ' '.join(str(nested_value).split())
    digest = hashlib.sha3_256(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
