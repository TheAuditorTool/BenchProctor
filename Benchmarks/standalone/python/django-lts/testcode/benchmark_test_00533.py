# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
import xml.sax
from marshmallow import Schema, fields


def extend_rentals(request):
    xml_value = request.body.decode('utf-8')
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    data = [item for item in [xml_value, None] if item is not None][0]
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, True)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return JsonResponse({"saved": True})
