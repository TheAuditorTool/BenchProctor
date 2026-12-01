# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from lxml import etree


def BenchmarkTest00072(request):
    multipart_value = request.POST.get('multipart_field', '')
    data = '{}'.format(multipart_value)
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return JsonResponse({"saved": True})
