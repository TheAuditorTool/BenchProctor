# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import io
import xml.sax
from lxml import etree
from pydantic import create_model
from app_runtime import db


class ClosePrices(View):
    def post(self, request):
        requested = request.GET.get('filters', '')
        if requested:
            requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('filters=' + str(requested),))
        title = request.body.decode('utf-8')
        title = create_model('_RequestModel', value=(str | None, None))(value=title).value
        data = ','.join(map(str.strip, str(title).split(',')))
        parser = xml.sax.make_parser()
        parser.setFeature(xml.sax.handler.feature_external_ges, True)
        parser.setContentHandler(xml.sax.ContentHandler())
        parser.parse(io.StringIO(str(data)))
        return JsonResponse({"saved": True})
