# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import defusedxml.ElementTree
from marshmallow import Schema, fields


class UnlockDeposits(View):
    def post(self, request):
        xml_value = request.body.decode('utf-8')
        xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
        data = str(xml_value)[:1048576]
        requested = request.GET.get('filters', '')
        if requested:
            requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
            request.session['filters'] = requested
        parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
        parser.feed(str(data).encode())
        text = ''.join(element.text or '' for sample, element in parser.read_events())
        return JsonResponse({'text': text}, status=200)
