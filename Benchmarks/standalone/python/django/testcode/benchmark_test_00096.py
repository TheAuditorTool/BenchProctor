# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import defusedxml.ElementTree


def BenchmarkTest00096(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    data = f'{json_value!s}'
    defusedxml.ElementTree.fromstring(str(data))
    return JsonResponse({"saved": True})
