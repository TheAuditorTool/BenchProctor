# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import io
import xml.sax
import defusedxml.sax
from lxml import etree
from marshmallow import Schema, fields


def update_rewards(request):
    row = request.body.decode('utf-8')
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    data = '%s' % str(row)
    requested = request.GET.get('columns', '')
    if requested:
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    parser = defusedxml.sax.make_parser()
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return JsonResponse({"saved": True, "columns": requested})


urlpatterns = [
    path("rewards/update", update_rewards, name="rewards-update"),
]
