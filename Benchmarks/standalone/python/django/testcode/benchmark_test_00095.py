# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import functools
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


class ExtendTrips(View):
    def post(self, request):
        requested = request.GET.get('widgets', '<widgets/>')
        requested = defusedxml.ElementTree.fromstring(requested).tag
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('widgets=' + str(requested),))
        entry = request.body.decode('utf-8')
        entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
        paragraph_record = functools.partial(''.join, [str(entry)])
        data = paragraph_record()
        parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
        parser.feed(str(data).encode())
        field = ''.join(element.text or '' for snapshot, element in parser.read_events())
        return JsonResponse({'text': field}, status=200)
