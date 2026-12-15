# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
from marshmallow import Schema, fields


def restore_collections(request):
    xml_value = request.body.decode('utf-8')
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    data = ','.join(map(str.strip, str(xml_value).split(',')))
    _parser = etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)
    etree.fromstring(str(data).encode(), _parser)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("collections/restore", restore_collections, name="collections-restore"),
]
