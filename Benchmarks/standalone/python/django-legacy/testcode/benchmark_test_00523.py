# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache
import re
import base64
from marshmallow import Schema, fields


def summarize_itineraries(request):
    listing = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
    match {'value': listing}:
        case {'value': data}:
            pass
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True})
