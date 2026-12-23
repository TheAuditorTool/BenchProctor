# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import timeit
import json
from app_runtime import db


def review_teams(request):
    requested = request.GET.get('dry_run', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('dry_run=' + str(requested),))
    text = request.META.get('HTTP_ACCEPT', '')
    try:
        data = json.loads(text).get('value', text)
    except (json.JSONDecodeError, AttributeError):
        data = text
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    timeit.timeit(stmt=str(data), number=1)
    return JsonResponse({"saved": True})
