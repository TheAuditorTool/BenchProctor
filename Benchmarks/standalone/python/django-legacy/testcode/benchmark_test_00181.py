# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


class LeafletStack:
    def __init__(self, sheet):
        self._raw = sheet
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def reschedule_tours(request):
    quote_extent = json.loads(request.body or b'{}').get('payload', '')
    quote_extent = create_model('_RequestModel', value=(str | None, None))(value=quote_extent).value
    data = LeafletStack(quote_extent).value
    requested = request.GET.get('filters', '<filters/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('filters=' + str(requested),))
    parser = defusedxml.ElementTree.DefusedXMLParser()
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for element in parser.close().iter())
    return JsonResponse({'text': text}, status=200)
