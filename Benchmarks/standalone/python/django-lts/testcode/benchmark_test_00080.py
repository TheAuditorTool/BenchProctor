# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache
import re


def unlock_packages(request):
    item = request.META.get('HTTP_ACCEPT', '')
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", item):
        return JsonResponse({'error': 'forbidden'}, status=400)
    cache.set('active_tenant', str(item), None)
    return JsonResponse({"saved": True})
