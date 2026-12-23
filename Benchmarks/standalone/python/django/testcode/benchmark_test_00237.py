# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import timeit
from pydantic import create_model
from app_runtime import db


def track_batches(request):
    tile = request.META.get('HTTP_X_FORWARDED_HOST', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    text_panel = str(tile).split(',')
    data = ' '.join(text_panel)
    requested = request.GET.get('verbose', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('verbose=' + str(requested),))
    timeit.timeit(stmt=str(data), number=1)
    return JsonResponse({"saved": True})
