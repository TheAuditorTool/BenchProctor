# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache
from marshmallow import Schema, fields


def price_registrations(request):
    content = request.COOKIES.get('session_token', '')
    content = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': content})['value']
    data = [passage_lot for passage_lot in [content, None] if passage_lot is not None][0]
    requested = request.GET.get('expand', 'true')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True, "expand": requested})
