# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from dataclasses import dataclass
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


@dataclass
class BulletinTile:
    payload: str
    content_type: str = 'text/plain'

def track_units(request):
    requested = request.GET.get('filters', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested).tag
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('filters=' + str(requested),))
    item = request.body.decode('utf-8')
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    title_piece = BulletinTile(payload=item)
    data = title_piece.payload
    doc = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()))
    return JsonResponse({'root': doc.getroot().tag}, status=200)
