# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import io
from dataclasses import dataclass
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


@dataclass
class LeafletBlock:
    payload: str
    content_type: str = 'text/plain'

def cancel_tasks(request):
    requested = request.GET.get('filters', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested).tag
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('filters=' + str(requested),))
    summary_column = request.body.decode('utf-8')
    summary_column = create_model('_RequestModel', value=(str | None, None))(value=summary_column).value
    part_row = LeafletBlock(payload=summary_column)
    data = part_row.payload
    doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
    return JsonResponse({'root': doc.getroot().tag}, status=200)
