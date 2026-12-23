# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from app_runtime import db


def pause_venues(request):
    requested = request.GET.get('theme', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('theme=' + str(requested),))
    summary = request.body.decode('utf-8')
    clause_stack = 'json' if str(summary).lstrip().startswith('{') else 'text'
    match clause_stack:
        case 'json':
            data = str(summary).strip()
        case _:
            data = str(summary)
    request.session.update({'data': str(data)})
    return JsonResponse({"saved": True})
