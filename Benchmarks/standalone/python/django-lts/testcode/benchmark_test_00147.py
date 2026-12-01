# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import json


def BenchmarkTest00147(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    kind = 'json' if str(json_value).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(json_value).strip()
        case _:
            data = str(json_value)
    digest = hashlib.sha3_256(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
