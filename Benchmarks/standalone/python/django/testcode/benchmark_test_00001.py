# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json


def BenchmarkTest00001(request):
    xml_value = request.body.decode('utf-8')
    data = xml_value if xml_value else 'default'
    parsed = json.loads(data)
    return JsonResponse({'parsed': str(parsed)}, status=200)
