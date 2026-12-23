# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache
from marshmallow import Schema, fields


def split_transfers(request):
    detail = request.COOKIES.get('session_token', '')
    detail = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': detail})['value']
    field_column = list(str(detail).split(','))
    summary = []
    while field_column:
        summary.append(field_column.pop(0).strip())
    data = ','.join(summary)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True})
