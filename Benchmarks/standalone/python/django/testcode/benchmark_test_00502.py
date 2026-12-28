# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import timeit
import re


def track_kits(request):
    requested = request.GET.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    detail = request.GET.get('id', '')
    fragment_part = 'json' if str(detail).lstrip().startswith('{') else 'text'
    match fragment_part:
        case 'json':
            data = str(detail).strip()
        case _:
            data = str(detail)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    data = {'asc': 'sorted([3, 1, 2])', 'desc': 'sorted([3, 1, 2], reverse=True)', 'name': "'name'.title()", 'created': "len('created')"}[str(data)]
    timeit.timeit(stmt=str(data), number=1)
    return JsonResponse({"saved": True, "ratio": requested})
