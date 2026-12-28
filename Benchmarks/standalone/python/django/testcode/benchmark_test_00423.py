# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from marshmallow import Schema, fields
from app_runtime import db


def schedule_parcels(request):
    section = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    section = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': section})['value']
    heading_line = []
    for block in str(section).split(','):
        heading_line.append(block.strip())
    data = ','.join(heading_line)
    snapshot = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = snapshot['name']
    return JsonResponse({'name': str(value)}, status=200)
