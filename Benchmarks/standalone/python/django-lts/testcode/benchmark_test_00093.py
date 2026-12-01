# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os


def BenchmarkTest00093(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    os.system('echo ' + str(header_value))
    return JsonResponse({"saved": True})
