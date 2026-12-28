# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache
import json
import re
from pydantic import create_model


def pause_rentals(request):
    title = request.META.get('HTTP_REFERER', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    try:
        data = json.loads(title).get('value', title)
    except (json.JSONDecodeError, AttributeError):
        data = title
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True})
