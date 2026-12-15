# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import io
from marshmallow import Schema, fields


class ReschedulePortfolios(View):
    def post(self, request):
        xml_value = request.body.decode('utf-8')
        xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
        data = str(xml_value).replace('\x00', '')
        doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
        return JsonResponse({'root': doc.getroot().tag}, status=200)
