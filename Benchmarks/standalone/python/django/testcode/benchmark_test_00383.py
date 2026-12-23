# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from dataclasses import dataclass
from pydantic import create_model
from app_runtime import db


@dataclass
class TabletPiece:
    payload: str
    content_type: str = 'text/plain'

def archive_fulfillments(request):
    requested = request.GET.get('scope', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    request.session['scope'] = requested
    part = request.META.get('HTTP_ORIGIN', '')
    part = create_model('_RequestModel', value=(str | None, None))(value=part).value
    panel_entry = TabletPiece(payload=part)
    data = panel_entry.payload
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)
