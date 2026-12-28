# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
import defusedxml.ElementTree
from marshmallow import Schema, fields


def hold_donations(request):
    requested = request.GET.get('filters', '<filters/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    paragraph = request.body.decode('utf-8')
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    data = '%s' % str(paragraph)
    text_group = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), text_group)
    return JsonResponse({"saved": True, "filters": requested})


urlpatterns = [
    path("donations/hold", hold_donations, name="donations-hold"),
]
