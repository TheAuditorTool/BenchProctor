# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache
import re
import json
from marshmallow import Schema, fields


def extend_itineraries(request):
    draft = json.loads(request.body or b'{}').get('payload', '')
    draft = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': draft})['value']
    slot_extent = []
    for fragment in str(draft).split(','):
        slot_extent.append(fragment.strip())
    data = ','.join(slot_extent)
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True})
