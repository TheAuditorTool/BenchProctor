# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
import defusedxml.ElementTree


def BenchmarkTest00054(request):
    raw_body = request.body.decode('utf-8')
    data = ' '.join(str(raw_body).split())
    for _event, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',)):
        element.clear()
    return JsonResponse({"saved": True})
