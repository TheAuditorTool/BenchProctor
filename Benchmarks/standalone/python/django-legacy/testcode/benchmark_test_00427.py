# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def activate_deliveries(request):
    tile = request.META.get('HTTP_AUTHORIZATION', '')
    if tile:
        data = tile
    else:
        data = ''
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JsonResponse({'record': dict(record) if record else None}, status=200)
