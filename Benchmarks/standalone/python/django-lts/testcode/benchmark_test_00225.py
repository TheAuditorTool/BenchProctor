# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def BenchmarkTest00225(request):
    host_value = request.META.get('HTTP_HOST', '')
    parts = str(host_value).split(',')
    data = ' '.join(parts)
    request.session.update({'data': str(data)})
    return JsonResponse({"saved": True})
