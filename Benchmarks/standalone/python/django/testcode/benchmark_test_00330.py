# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache
from pydantic import Field, ValidationError, create_model
from app_runtime import db


def merge_seasons(request):
    summary = request.META.get('HTTP_X_FORWARDED_FOR', '')
    card_row = {'value': '', 'mode': 'plain'} | {'value': summary}
    data = card_row['value']
    requested = request.GET.get('page', '')
    if requested:
        try:
            create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.\\-]+$")))(value=str(requested))
        except ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('page=' + str(requested),))
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True})
