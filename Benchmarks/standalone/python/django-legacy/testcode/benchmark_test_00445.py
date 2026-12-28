# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import json


def split_trips(request):
    block = request.META.get('HTTP_ACCEPT', '')
    try:
        data = json.loads(block).get('value', block)
    except (json.JSONDecodeError, AttributeError):
        data = block
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session.update({'data': str(data)})
    return JsonResponse({"saved": True})
