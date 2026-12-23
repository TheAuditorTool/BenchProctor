# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from app_runtime import db


def settle_vouchers(request):
    slot = request.META.get('HTTP_REFERER', '')
    try:
        data = json.loads(slot).get('value', slot)
    except (json.JSONDecodeError, AttributeError):
        data = slot
    part_panel = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    if part_panel is None:
        return JsonResponse({'error': 'not found'}, status=404)
    value = part_panel['name']
    return JsonResponse({'name': str(value)}, status=200)
