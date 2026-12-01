# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests


def BenchmarkTest00001(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    strip_value = lambda v: v.strip()
    data = strip_value(header_value)
    requests.get(str(data), allow_redirects=False)
    return JsonResponse({"saved": True})
