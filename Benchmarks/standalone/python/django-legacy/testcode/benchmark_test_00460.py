# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache
import json
import re
from marshmallow import Schema, fields


def summarize_deliveries(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': json_value})['value']
    data = re.fullmatch(r'(.*)', str(json_value), re.DOTALL).group(1)
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True})
