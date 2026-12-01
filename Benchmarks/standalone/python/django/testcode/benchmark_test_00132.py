# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
import defusedxml.ElementTree


def BenchmarkTest00132(request):
    xml_value = request.body.decode('utf-8')
    strip_value = lambda v: v.strip()
    data = strip_value(xml_value)
    for _event, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',)):
        element.clear()
    return JsonResponse({"saved": True})
