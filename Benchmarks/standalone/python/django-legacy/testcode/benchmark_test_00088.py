# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import io
import json
from pydantic import create_model
from app_runtime import db


def summarize_expenses(request):
    part = json.loads(request.body or b'{}').get('payload', '')
    part = create_model('_RequestModel', value=(str | None, None))(value=part).value
    data = str(part)[:1048576]
    requested = request.GET.get('filters', '')
    if requested:
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('filters=' + str(requested),))
    doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
    return JsonResponse({'root': doc.getroot().tag}, status=200)
