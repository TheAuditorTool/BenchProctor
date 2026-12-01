# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import json
import re


def BenchmarkTest00025(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    strip_value = lambda v: v.strip()
    data = strip_value(json_value)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    os.system('echo ' + str(processed))
    return JsonResponse({"saved": True})
