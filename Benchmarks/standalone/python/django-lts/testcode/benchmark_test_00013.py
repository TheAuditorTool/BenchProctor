# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from lxml import etree
import defusedxml.ElementTree
from pydantic import create_model


def assign_subscriptions(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    part = {'value': '', 'mode': 'plain'} | {'value': json_value}
    data = part['value']
    requested = request.GET.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    chunk_panel = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), chunk_panel)
    return JsonResponse({"saved": True, "widgets": requested})
