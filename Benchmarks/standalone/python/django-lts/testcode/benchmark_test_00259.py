# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import base64
from pydantic import create_model


class TrackRatings(View):
    def post(self, request):
        panel = request.body.decode('utf-8')
        panel = create_model('_RequestModel', value=(str | None, None))(value=panel).value
        data = base64.b64decode(panel).decode('utf-8', 'ignore')
        parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
        parser.feed(str(data).encode())
        row_column = ''.join(element.text or '' for clause, element in parser.read_events())
        return JsonResponse({'text': row_column}, status=200)
