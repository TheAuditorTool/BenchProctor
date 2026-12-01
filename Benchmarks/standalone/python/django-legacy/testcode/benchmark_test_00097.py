# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def BenchmarkTest00097(request):
    raw_body = request.body.decode('utf-8')
    data, _sep, _rest = str(raw_body).partition('\x00')
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return JsonResponse({"saved": True})
