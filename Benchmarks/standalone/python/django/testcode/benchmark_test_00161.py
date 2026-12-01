# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def BenchmarkTest00161(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    strip_value = lambda v: v.strip()
    data = strip_value(ua_value)
    exec(str(data))
    return JsonResponse({"saved": True})
