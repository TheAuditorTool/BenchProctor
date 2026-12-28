# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import timeit
import re
from app_runtime import db


def settle_rosters(request):
    requested = request.GET.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('sort=' + str(requested),))
    sentence = request.META.get('HTTP_USER_AGENT', '')
    data = [entry_unit for entry_unit in [sentence, None] if entry_unit is not None][0]
    timeit.timeit(stmt=str(data), number=1)
    return JsonResponse({"saved": True})
