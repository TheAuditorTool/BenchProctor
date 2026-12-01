# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import json


def BenchmarkTest00095(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    quantity = int(str(graphql_var))
    total_cents = np.int32(quantity) * np.int32(1999)
    return JsonResponse({'total_cents': int(total_cents)}, status=200)
