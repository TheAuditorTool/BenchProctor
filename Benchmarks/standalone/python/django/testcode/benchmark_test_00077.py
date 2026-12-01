# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import json


def BenchmarkTest00077(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    data = json.loads(graphql_var).get('value', '')
    os.unlink('/var/app/data/' + str(data))
    return JsonResponse({"saved": True})
