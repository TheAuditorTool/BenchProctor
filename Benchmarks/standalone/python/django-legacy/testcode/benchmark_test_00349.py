# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
import io
import json
from pydantic import create_model
from app_runtime import db


def estimate_visits(request):
    segment = json.loads(request.body or b'{}').get('payload', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    data = str(segment)[:1048576]
    requested = request.GET.get('filters', '')
    if requested:
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('filters=' + str(requested),))
    doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False))
    return JsonResponse({'root': doc.getroot().tag}, status=200)


urlpatterns = [
    path("visits/estimate", estimate_visits, name="visits-estimate"),
]
