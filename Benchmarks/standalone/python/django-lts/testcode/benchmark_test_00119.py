# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
import json


def BenchmarkTest00119(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    data = ' '.join(str(json_value).split())
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
