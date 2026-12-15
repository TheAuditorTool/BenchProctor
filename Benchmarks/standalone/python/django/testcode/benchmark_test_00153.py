# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
from marshmallow import Schema, fields


def notify_vendors(request):
    xml_value = request.body.decode('utf-8')
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    def normalize(value):
        return value.strip()
    data = normalize(xml_value)
    _parser = etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)
    etree.fromstring(str(data).encode(), _parser)
    return JsonResponse({"saved": True})
