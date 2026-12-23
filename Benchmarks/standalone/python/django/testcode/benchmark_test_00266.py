# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import defusedxml.ElementTree
from marshmallow import Schema, fields


def price_drivers(request):
    xml_value = request.body.decode('utf-8')
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    data = ','.join(map(str.strip, str(xml_value).split(',')))
    requested = request.GET.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    request.session['widgets'] = requested
    item = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), item)
    return JsonResponse({"saved": True})
