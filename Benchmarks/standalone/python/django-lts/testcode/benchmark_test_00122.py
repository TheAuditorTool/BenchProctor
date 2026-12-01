# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def BenchmarkTest00122(request, path_param):
    path_value = path_param
    def normalize(value):
        return value.strip()
    data = normalize(path_value)
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return JsonResponse({"saved": True})
