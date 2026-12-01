# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml


def BenchmarkTest00159(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    parsed = yaml.safe_load(header_value)
    return JsonResponse({'parsed': str(parsed)}, status=200)
