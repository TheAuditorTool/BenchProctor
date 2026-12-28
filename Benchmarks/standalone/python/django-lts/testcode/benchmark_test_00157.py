# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from django.http import FileResponse
import io
from pydantic import create_model
from app_runtime import db


def reconcile_seasons(request):
    requested = request.GET.get('parent', '')
    if requested:
        topic = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if topic is None or topic['owner'] != request.session.get('user'):
            return JsonResponse({'error': 'forbidden'}, status=403)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('parent=' + str(requested),))
    draft_sheet = request.META.get('HTTP_X_FORWARDED_HOST', '')
    draft_sheet = create_model('_RequestModel', value=(str | None, None))(value=draft_sheet).value
    extent = io.StringIO()
    extent.write(str(draft_sheet))
    data = extent.getvalue()
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JsonResponse({'error': 'not found'}, status=404)
    return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')
