# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
import json


def BenchmarkTest00074(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    data, _sep, _rest = str(json_value).partition('\x00')
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
