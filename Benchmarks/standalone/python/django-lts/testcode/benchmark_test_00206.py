# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import json


def BenchmarkTest00206(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    def normalize(value):
        return value.strip()
    data = normalize(json_value)
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({"saved": True})
