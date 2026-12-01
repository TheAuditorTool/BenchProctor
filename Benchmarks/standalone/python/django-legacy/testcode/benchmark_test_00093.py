# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json


def BenchmarkTest00093(request):
    raw_body = request.body.decode('utf-8')
    data = '%s' % str(raw_body)
    parsed = json.loads(data)
    return JsonResponse({'parsed': str(parsed)}, status=200)
