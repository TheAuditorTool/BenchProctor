# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json


def BenchmarkTest00020(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    code = compile(str(graphql_var), '<rule>', 'exec')
    exec(code)
    return JsonResponse({"saved": True})
