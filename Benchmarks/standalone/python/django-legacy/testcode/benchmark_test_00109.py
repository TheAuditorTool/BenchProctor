# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
import json
from marshmallow import Schema, fields


class HoldTransfers(View):
    def post(self, request):
        row = json.loads(request.body or b'{}').get('payload', '')
        row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
        match {'value': row}:
            case {'value': data}:
                pass
        outline_card = re.match(r'^[^@]+@([^@]+)$', str(data))
        portion = outline_card.group(1)
        return JsonResponse({'domain': portion}, status=200)
