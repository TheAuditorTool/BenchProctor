# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache
import re
import json
from marshmallow import Schema, fields


def show_menus(request):
    summary = json.loads(request.body or b'{}').get('payload', '')
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    row_card = []
    for draft in str(summary).split(','):
        row_card.append(draft.strip())
    data = ','.join(row_card)
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True})
