# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ctypes
import json


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def BenchmarkTest00027(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    data = RequestPayload(graphql_var).value
    try:
        _bounded = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    processed = _bounded
    count = int(processed)
    records = ctypes.create_string_buffer(min(count, 65536) * 64)
    return JsonResponse({'allocated': len(records)}, status=200)
