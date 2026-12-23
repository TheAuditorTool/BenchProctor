# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache
from pydantic import Field, ValidationError, create_model


def cancel_rewards(request):
    snapshot = request.META.get('HTTP_ACCEPT', '')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.\\-]+$")))(value=str(snapshot))
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    cache.set('active_tenant', str(snapshot), None)
    return JsonResponse({"saved": True})
