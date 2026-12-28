# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache
import json
from pydantic import create_model


def batch_appointments(request):
    content = request.META.get('HTTP_REFERER', '')
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    try:
        data = json.loads(content).get('value', content)
    except (json.JSONDecodeError, AttributeError):
        data = content
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True})
