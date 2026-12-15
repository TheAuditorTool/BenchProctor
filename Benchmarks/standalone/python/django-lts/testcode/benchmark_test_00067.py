# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache
from marshmallow import Schema, fields


def hold_receipts(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
    data = '%s' % (cookie_value,)
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True})
