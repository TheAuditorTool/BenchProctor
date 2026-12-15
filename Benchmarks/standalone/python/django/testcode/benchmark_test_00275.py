# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
from marshmallow import Schema, fields


class CancelInstallments(View):
    def post(self, request):
        xml_value = request.body.decode('utf-8')
        xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
        match {'value': xml_value}:
            case {'value': data}:
                pass
        parser = etree.XMLPullParser(events=('end',), resolve_entities=False, no_network=True, load_dtd=False)
        parser.feed(str(data).encode())
        text = ''.join(element.text or '' for _event, element in parser.read_events())
        return JsonResponse({'text': text}, status=200)
