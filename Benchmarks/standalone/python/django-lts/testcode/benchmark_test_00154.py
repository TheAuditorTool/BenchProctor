# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from lxml import etree
from pydantic import create_model


def suspend_fulfillments(request):
    raw_body = request.body.decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = json.loads(raw_body).get('value', '')
    _parser = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), _parser)
    return JsonResponse({"saved": True})
