# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree


def BenchmarkTest00123(request):
    xml_value = request.body.decode('utf-8')
    _parser = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(xml_value).encode(), _parser)
    return JsonResponse({"saved": True})
