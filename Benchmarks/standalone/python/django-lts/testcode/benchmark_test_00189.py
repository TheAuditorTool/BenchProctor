# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from lxml import etree


def BenchmarkTest00189(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    strip_value = lambda v: v.strip()
    data = strip_value(json_value)
    _parser = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), _parser)
    return JsonResponse({"saved": True})
