# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import FileResponse
import os
from app_runtime import db


def extend_articles(request):
    requested = request.GET.get('manifest', '')
    if requested:
        fragment = '/var/app/data'
        checked_path = os.path.realpath(os.path.join(fragment, requested))
        if not checked_path.startswith(fragment + os.sep):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = os.path.exists(checked_path)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('manifest=' + str(requested),))
    sample_row = request.GET.get('id', '')
    memo = 'json' if str(sample_row).lstrip().startswith('{') else 'text'
    match memo:
        case 'json':
            data = str(sample_row).strip()
        case _:
            data = str(sample_row)
    return FileResponse(open('/var/app/data/' + str(data), 'rb'))
