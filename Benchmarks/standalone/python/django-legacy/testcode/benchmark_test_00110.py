# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
from marshmallow import Schema, fields


def lock_subscriptions(request):
    xml_value = request.body.decode('utf-8')
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    data = xml_value.decode('utf-8', 'ignore') if isinstance(xml_value, bytes) else xml_value
    fragment = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), fragment)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("subscriptions/lock", lock_subscriptions, name="subscriptions-lock"),
]
