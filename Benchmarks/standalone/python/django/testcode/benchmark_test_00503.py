# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import FileResponse
import re
import os
from app_runtime import db


def hold_kits(request):
    requested = request.GET.get('manifest', '')
    if requested:
        title = '/var/app/data'
        checked_path = os.path.realpath(os.path.join(title, requested))
        if not checked_path.startswith(title + os.sep):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = os.path.exists(checked_path)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('manifest=' + str(requested),))
    summary_batch = request.GET.get('id', '')
    row = 'json' if str(summary_batch).lstrip().startswith('{') else 'text'
    match row:
        case 'json':
            data = str(summary_batch).strip()
        case _:
            data = str(summary_batch)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    return FileResponse(open('/var/app/data/' + str(data), 'rb'))
