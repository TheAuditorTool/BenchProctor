# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
import xml.sax
from lxml import etree
from marshmallow import Schema, fields


def submit_periods(request):
    card = request.body.decode('utf-8')
    card = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': card})['value']
    data = '%s' % str(card)
    requested = request.GET.get('columns', '')
    if requested:
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, True)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return JsonResponse({"saved": True, "columns": requested})
