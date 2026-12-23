# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from dataclasses import dataclass
from pydantic import create_model
from app_runtime import db


@dataclass
class NotebookPart:
    payload: str
    content_type: str = 'text/plain'

def publish_installments(request):
    requested = request.GET.get('scope', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    request.session['scope'] = requested
    phrase = request.META.get('HTTP_ORIGIN', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    part_batch = NotebookPart(payload=phrase)
    data = part_batch.payload
    if request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)
