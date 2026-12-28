# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
import json
from marshmallow import Schema, fields


class SummarizeParcels(View):
    def post(self, request):
        portion = json.loads(request.body or b'{}').get('payload', '')
        portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
        match {'value': portion}:
            case {'value': data}:
                pass
        outline_column = re.match(r'^[^@]+@([^@]+)$', str(data))
        if outline_column is not None:
            entry = outline_column.group(1)
            return JsonResponse({'domain': entry}, status=200)
        else:
            return JsonResponse({'error': 'not an email address'}, status=400)
        return JsonResponse({"saved": True})
