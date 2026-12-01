# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json


def BenchmarkTest00060(request):
    raw_body = request.body.decode('utf-8')
    strip_value = lambda v: v.strip()
    data = strip_value(raw_body)
    parsed = json.loads(data)
    return JsonResponse({'parsed': str(parsed)}, status=200)
