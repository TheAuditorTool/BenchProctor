# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pathlib import Path


def BenchmarkTest00023(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    def normalize(value):
        return value.strip()
    data = normalize(json_value)
    Path('/var/app/data/' + str(data)).write_text('data')
    return JsonResponse({"saved": True})
