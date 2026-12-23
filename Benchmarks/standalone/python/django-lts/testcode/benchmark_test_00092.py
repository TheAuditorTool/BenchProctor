# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from lxml import etree
import defusedxml.ElementTree
from pydantic import create_model


def suspend_rosters(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    cell = {'value': '', 'mode': 'plain'} | {'value': json_value}
    data = cell['value']
    requested = request.GET.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    page_piece = etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)
    etree.fromstring(str(data).encode(), page_piece)
    return JsonResponse({"saved": True, "widgets": requested})
