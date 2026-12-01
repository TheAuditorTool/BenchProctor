# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
import json


def BenchmarkTest00238(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    strip_value = lambda v: v.strip()
    data = strip_value(json_value)
    requests.get(str(data), allow_redirects=False)
    return JsonResponse({"saved": True})
