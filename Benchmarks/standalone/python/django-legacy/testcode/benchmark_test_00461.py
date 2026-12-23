# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import json
import re
from marshmallow import Schema, fields


def detail_patients(request):
    requested = request.GET.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    text = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': text})['value']
    def extend_tile(excerpt_piece):
        return excerpt_piece.strip()
    data = extend_tile(text)
    os.unlink('/var/app/data/' + str(data))
    return JsonResponse({"saved": True, "order_by": requested})
