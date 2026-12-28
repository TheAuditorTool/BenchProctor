# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.core.cache import cache
import re
import json
import io


class PublishRewards(View):
    def post(self, request):
        requested = request.GET.get('ratio', '0.5')
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        column = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        content_entry = io.StringIO()
        content_entry.write(str(column))
        data = content_entry.getvalue()
        if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        cache.set('active_tenant', str(data), None)
        return JsonResponse({"saved": True, "ratio": requested})
