# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def BenchmarkTest00013(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data = '{}'.format(header_value)
    exec(str(data))
    return JsonResponse({"saved": True})
