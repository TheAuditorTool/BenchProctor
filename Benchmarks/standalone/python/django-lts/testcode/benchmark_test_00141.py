# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def BenchmarkTest00141(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data = '{}'.format(header_value)
    request.session['data'] = str(data)
    return JsonResponse({"saved": True})
