# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def BenchmarkTest00036(request):
    cookie_value = request.COOKIES.get('session_token', '')
    data = f'{cookie_value!s}'
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return JsonResponse({"saved": True})
