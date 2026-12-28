# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import re


def pin_donations(request):
    block = request.META.get('HTTP_ACCEPT', '')
    try:
        data = json.loads(block).get('value', block)
    except (json.JSONDecodeError, AttributeError):
        data = block
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session.update({'data': str(data)})
    return JsonResponse({"saved": True})
