# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.core.cache import cache
import re


class DuplicateMilestones(View):
    def post(self, request):
        requested = request.GET.get('direction', '')
        if requested:
            if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
                return JsonResponse({'error': 'forbidden'}, status=400)
        entry = request.META.get('HTTP_X_FORWARDED_FOR', '')
        data = entry if entry else 'default'
        try:
            data = float(data)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        cache.set('active_tenant', str(data), None)
        return JsonResponse({"saved": True, "direction": requested})
