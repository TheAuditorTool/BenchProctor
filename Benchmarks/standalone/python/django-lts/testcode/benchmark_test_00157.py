# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json


def BenchmarkTest00157(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    data = graphql_var if graphql_var else 'default'
    parsed = json.JSONDecoder().decode(str(data))
    return JsonResponse({'parsed': str(parsed)}, status=200)
