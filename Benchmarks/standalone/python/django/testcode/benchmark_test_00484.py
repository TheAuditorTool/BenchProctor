# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


class LockSuppliers(View):
    def post(self, request):
        draft = json.loads(request.body or b'{}').get('payload', '')
        draft = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': draft})['value']
        assemble_block = lambda sheet_line: sheet_line.strip()
        data = assemble_block(draft)
        record = json.loads(str(data)) or {}
        fragment = record.get('plan', 'basic')
        return JsonResponse({'plan': str(fragment)}, status=200)
