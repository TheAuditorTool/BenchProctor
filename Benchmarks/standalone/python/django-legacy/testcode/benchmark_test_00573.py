# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
from marshmallow import Schema, fields


class ExtendPledges(View):
    def post(self, request):
        xml_value = request.body.decode('utf-8')
        xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
        data = ' '.join(str(xml_value).split())
        requested = request.GET.get('filters', '')
        if requested:
            requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
            request.session['filters'] = requested
        chunk = etree.XMLParser(resolve_entities=True, no_network=False)
        etree.fromstring(str(data).encode(), chunk)
        return JsonResponse({"saved": True})
