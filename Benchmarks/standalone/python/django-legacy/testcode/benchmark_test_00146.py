# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


def split_products(request):
    notice = request.body.decode('utf-8')
    data = '%s' % str(notice)
    requested = request.GET.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['sort'] = requested
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    strip_part = compile(str(data), '<rule>', 'exec')
    exec(strip_part)
    return JsonResponse({"saved": True})
