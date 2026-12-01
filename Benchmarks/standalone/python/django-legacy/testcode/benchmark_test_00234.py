# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml


def BenchmarkTest00234(request):
    host_value = request.META.get('HTTP_HOST', '')
    data = '%s' % (host_value,)
    parsed = yaml.safe_load(data)
    return JsonResponse({'parsed': str(parsed)}, status=200)
