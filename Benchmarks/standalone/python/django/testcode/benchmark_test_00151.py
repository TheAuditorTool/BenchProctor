# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
from marshmallow import Schema, fields
from app_runtime import db


class PinTerms(View):
    def post(self, request):
        section = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        section = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': section})['value']
        page_unit = []
        for snapshot in str(section).split(','):
            page_unit.append(snapshot.strip())
        data = ','.join(page_unit)
        block = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
        if block is None:
            return JsonResponse({'error': 'not found'}, status=404)
        value = block['name']
        return JsonResponse({'name': str(value)}, status=200)
