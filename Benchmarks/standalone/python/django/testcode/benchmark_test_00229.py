# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


def unlock_rosters(request):
    card = request.POST.get('field', '')
    data = card if card else 'default'
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['data'] = str(data)
    return JsonResponse({"saved": True})
