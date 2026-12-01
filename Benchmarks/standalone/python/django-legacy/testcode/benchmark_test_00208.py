# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache
import json


def BenchmarkTest00208(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    data = '%s' % (json_value,)
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True})
