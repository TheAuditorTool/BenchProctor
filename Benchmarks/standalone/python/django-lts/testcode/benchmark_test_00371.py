# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
from marshmallow import Schema, fields


class ReserveWarranties(View):
    def post(self, request):
        listing = request.body.decode('utf-8')
        listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
        if listing:
            data = listing
        else:
            data = ''
        parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
        parser.feed(str(data).encode())
        content_unit = ''.join(element.text or '' for part, element in parser.read_events())
        return JsonResponse({'text': content_unit}, status=200)
