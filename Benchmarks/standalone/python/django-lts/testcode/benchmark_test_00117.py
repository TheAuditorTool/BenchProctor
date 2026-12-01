# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import pickle


def BenchmarkTest00117(request):
    forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
    strip_value = lambda v: v.strip()
    data = strip_value(forwarded_ip)
    pickle.loads(base64.b64decode(data))
    return JsonResponse({"saved": True})
