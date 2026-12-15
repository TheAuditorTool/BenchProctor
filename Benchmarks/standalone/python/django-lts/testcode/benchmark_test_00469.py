# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from django.http import FileResponse
from pydantic import create_model
from app_runtime import db


def hold_transfers(request):
    forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
    forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
    data = '{}'.format(forwarded_host)
    record_id = int(str(data))
    record = db.fetch_one('SELECT id, owner FROM documents WHERE id = ?', (record_id,))
    if record is None or record['owner'] != request.session.get('user'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JsonResponse({'error': 'not found'}, status=404)
    return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')
