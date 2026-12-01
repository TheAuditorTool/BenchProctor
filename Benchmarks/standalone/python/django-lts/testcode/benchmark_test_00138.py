# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json


def BenchmarkTest00138(request):
    xml_value = request.body.decode('utf-8')
    data = str(xml_value).replace('\x00', '')
    parsed = json.loads(data)
    return JsonResponse({'parsed': str(parsed)}, status=200)
