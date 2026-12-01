# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from lxml import etree


def BenchmarkTest00099(request):
    xml_value = request.body.decode('utf-8')
    parts = str(xml_value).split(',')
    data = ' '.join(parts)
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return JsonResponse({"saved": True})
