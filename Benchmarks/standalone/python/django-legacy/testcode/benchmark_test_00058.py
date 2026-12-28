# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import timeit
import re
from app_runtime import db


def show_seasons(request):
    requested = request.GET.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('sort=' + str(requested),))
    notice = request.META.get('HTTP_USER_AGENT', '')
    data = [panel_row for panel_row in [notice, None] if panel_row is not None][0]
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    data = {'asc': 'sorted([3, 1, 2])', 'desc': 'sorted([3, 1, 2], reverse=True)', 'name': "'name'.title()", 'created': "len('created')"}[str(data)]
    timeit.timeit(stmt=str(data), number=1)
    return JsonResponse({"saved": True})
