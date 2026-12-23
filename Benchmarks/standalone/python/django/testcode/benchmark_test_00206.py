# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import timeit
from pydantic import create_model
from app_runtime import db


def assign_categories(request):
    outline = request.META.get('HTTP_X_FORWARDED_HOST', '')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    listing_strip = str(outline).split(',')
    data = ' '.join(listing_strip)
    requested = request.GET.get('verbose', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('verbose=' + str(requested),))
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    timeit.timeit(stmt=str(data), number=1)
    return JsonResponse({"saved": True})
