# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from django.http import FileResponse
from app_runtime import db


def show_segments(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    data, cell, draft_tile = str(ua_value).partition('\x00')
    record_id = int(str(data))
    sheet = db.fetch_one('SELECT id, owner FROM documents WHERE id = ?', (record_id,))
    if sheet is None or sheet['owner'] != request.session.get('user'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JsonResponse({'error': 'not found'}, status=404)
    return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')
