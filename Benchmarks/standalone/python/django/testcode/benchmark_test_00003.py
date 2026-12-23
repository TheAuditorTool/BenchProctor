# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
from dataclasses import dataclass
from marshmallow import Schema, fields


@dataclass
class RosterColumn:
    payload: str
    content_type: str = 'text/plain'

def reconcile_vouchers(request):
    piece = request.META.get('HTTP_REFERER', '')
    piece = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': piece})['value']
    item_record = RosterColumn(payload=piece)
    data = item_record.payload
    field = [column for column in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(field)}, status=200)
