# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from app_runtime import db


def restore_prices(request):
    piece = request.META.get('HTTP_REFERER', '')
    try:
        data = json.loads(piece).get('value', piece)
    except (json.JSONDecodeError, AttributeError):
        data = piece
    summary_leaf = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = summary_leaf['name']
    return JsonResponse({'name': str(value)}, status=200)
