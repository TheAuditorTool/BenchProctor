# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import base64
import pickle


def BenchmarkTest00179(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    parts = str(json_value).split(',')
    data = ' '.join(parts)
    pickle.loads(base64.b64decode(data))
    return JsonResponse({"saved": True})
