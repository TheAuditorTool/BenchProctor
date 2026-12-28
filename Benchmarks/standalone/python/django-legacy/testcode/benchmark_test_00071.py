# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache
import json
import io


def hold_segments(request):
    requested = request.GET.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    column = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    item_stack = io.StringIO()
    item_stack.write(str(column))
    data = item_stack.getvalue()
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True, "ratio": requested})
