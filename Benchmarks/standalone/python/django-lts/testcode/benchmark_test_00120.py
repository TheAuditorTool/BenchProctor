# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
from marshmallow import Schema, fields


def unlock_products(request):
    xml_value = request.body.decode('utf-8')
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    data = '%s' % (xml_value,)
    panel = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), panel)
    return JsonResponse({"saved": True})
