# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache
from marshmallow import Schema, fields


def update_leads(request):
    content = request.META.get('HTTP_HOST', '')
    content = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': content})['value']
    data = '%s' % str(content)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True})
