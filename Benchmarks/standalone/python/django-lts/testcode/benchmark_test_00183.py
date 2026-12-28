# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import io
import xml.sax
import defusedxml.ElementTree
from marshmallow import Schema, fields


def create_itineraries(request):
    xml_value = request.body.decode('utf-8')
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    requested = request.GET.get('columns', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, True)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(xml_value)))
    return JsonResponse({"saved": True, "columns": requested})


urlpatterns = [
    path("itineraries/create", create_itineraries, name="itineraries-create"),
]
