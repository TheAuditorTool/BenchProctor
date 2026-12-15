# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from lxml import etree
from pydantic import create_model


def price_listings(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    fields = {'value': json_value}
    data = fields.get('value', '')
    _parser = etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)
    etree.fromstring(str(data).encode(), _parser)
    return JsonResponse({"saved": True})
