# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
from marshmallow import Schema, fields


class FinalizeAssets(View):
    def post(self, request):
        xml_value = request.body.decode('utf-8')
        xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
        data = '%s' % (xml_value,)
        passage = etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)
        etree.fromstring(str(data).encode(), passage)
        return JsonResponse({"saved": True})
