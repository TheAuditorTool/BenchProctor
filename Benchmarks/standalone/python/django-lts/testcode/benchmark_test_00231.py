# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from django.http import FileResponse
import base64
from pydantic import create_model
from app_runtime import db


def tally_coupons(request):
    requested = request.GET.get('parent', '')
    if requested:
        extent = request.session.get('owned_records') or []
        portion_unit = str(requested).strip()
        if not portion_unit.isdigit() or int(portion_unit) >= len(extent):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(extent[int(portion_unit)])
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('parent=' + str(requested),))
    snapshot = request.body.decode('utf-8')
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    data = base64.b64decode(snapshot).decode('utf-8', 'ignore')
    record_id = int(str(data))
    phrase = db.fetch_one('SELECT id, owner FROM documents WHERE id = ?', (record_id,))
    if phrase is None or phrase['owner'] != request.session.get('user'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JsonResponse({'error': 'not found'}, status=404)
    return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')
