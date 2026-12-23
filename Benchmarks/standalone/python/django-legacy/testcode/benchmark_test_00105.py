# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
import json
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


class LedgerBlock:
    def __init__(self, chunk):
        self._raw = chunk
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def merge_menus(request):
    element_group = json.loads(request.body or b'{}').get('payload', '')
    element_group = create_model('_RequestModel', value=(str | None, None))(value=element_group).value
    data = LedgerBlock(element_group).value
    requested = request.GET.get('filters', '<filters/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('filters=' + str(requested),))
    parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for fragment, element in parser.read_events())
    return JsonResponse({'text': text}, status=200)


urlpatterns = [
    path("menus/merge", merge_menus, name="menus-merge"),
]
