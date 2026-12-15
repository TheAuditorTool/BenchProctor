# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import io
from marshmallow import Schema, fields


def suspend_channels(request):
    xml_value = request.body.decode('utf-8')
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    buffer = io.StringIO()
    buffer.write(str(xml_value))
    data = buffer.getvalue()
    _parser = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), _parser)
    return JsonResponse({"saved": True})
