# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import pickle


def BenchmarkTest00090(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    pickle.loads(base64.b64decode(header_value))
    return JsonResponse({"saved": True})
