# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import re
import json
from marshmallow import Schema, fields


def split_segments(request):
    requested = request.GET.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    block = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
    def deliver_record(outline_leaf):
        return outline_leaf.strip()
    data = deliver_record(block)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.unlink('/var/app/data/' + str(data))
    return JsonResponse({"saved": True, "order_by": requested})
