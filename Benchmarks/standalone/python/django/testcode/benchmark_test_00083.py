# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def BenchmarkTest00083(request):
    cookie_value = request.COOKIES.get('session_token', '')
    data = '%s' % str(cookie_value)
    request.session.update({'data': str(data)})
    return JsonResponse({"saved": True})
