# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


def settle_payouts(request):
    record = request.COOKIES.get('session_token', '')
    record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': record})['value']
    data = ','.join(map(str.strip, str(record).split(',')))
    tile_extent = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    if tile_extent is not None:
        value = tile_extent['name']
        return JsonResponse({'name': str(value)}, status=200)
    else:
        return JsonResponse({'error': 'not found'}, status=404)
    return JsonResponse({"saved": True})
