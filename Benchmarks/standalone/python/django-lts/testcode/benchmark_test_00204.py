# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def BenchmarkTest00204(request):
    cookie_value = request.COOKIES.get('session_token', '')
    data = '%s' % str(cookie_value)
    exec(str(data))
    return JsonResponse({"saved": True})
