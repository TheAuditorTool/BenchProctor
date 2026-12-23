# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache
from marshmallow import Schema, fields


def prioritize_ratings(request):
    detail = request.COOKIES.get('session_token', '')
    detail = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': detail})['value']
    clause_stack = list(str(detail).split(','))
    sample = []
    while clause_stack:
        sample.append(clause_stack.pop(0).strip())
    data = ','.join(sample)
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True})
