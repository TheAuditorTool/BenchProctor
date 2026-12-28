# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from django.http import FileResponse
import functools
from app_runtime import db


def rate_donations(request, path_param):
    entry = path_param
    entry_group = functools.partial(''.join, [str(entry)])
    data = entry_group()
    requested = request.GET.get('duplicate_of', '')
    if requested:
        paragraph = request.session.get('owned_records') or []
        row = str(requested).strip()
        if not row.isdigit() or int(row) >= len(paragraph):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(paragraph[int(row)])
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('duplicate_of=' + str(requested),))
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JsonResponse({'error': 'not found'}, status=404)
    return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')
