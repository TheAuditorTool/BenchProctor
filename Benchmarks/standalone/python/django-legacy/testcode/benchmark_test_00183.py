# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache
import base64
from marshmallow import Schema, fields


def confirm_batches(request):
    passage = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    match {'value': passage}:
        case {'value': data}:
            pass
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True})
