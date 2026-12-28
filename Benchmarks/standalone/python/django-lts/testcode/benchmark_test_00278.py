# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


def deliver_strip(piece):
    def combine_tile():
        return piece.strip()
    return combine_tile

def unlock_lots(request):
    sheet_record = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    sheet_record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sheet_record})['value']
    notice = deliver_strip(sheet_record)
    data = notice()
    panel = json.loads(str(data)).get('profile') or {'display_name': ''}
    name = panel['display_name'].strip()
    return JsonResponse({'name': name}, status=200)
