# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
import defusedxml.ElementTree
import json


def BenchmarkTest00118(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    data = '{}'.format(json_value)
    for _event, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',)):
        element.clear()
    return JsonResponse({"saved": True})
