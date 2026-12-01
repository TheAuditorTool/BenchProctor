# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests


def BenchmarkTest00189(request):
    xml_value = request.body.decode('utf-8')
    data = xml_value if xml_value else 'default'
    requests.get(str(data), allow_redirects=False)
    return JsonResponse({"saved": True})
