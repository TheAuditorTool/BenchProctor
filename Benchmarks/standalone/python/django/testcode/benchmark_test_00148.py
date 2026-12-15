# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


class SplitRefunds(View):
    def post(self, request):
        json_value = json.loads(request.body or b'{}').get('payload', '')
        json_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': json_value})['value']
        if json_value:
            data = json_value
        else:
            data = ''
        settings = json.loads(str(data))
        if settings is None:
            return JsonResponse({'error': 'no settings'}, status=400)
        tier = settings.get('plan', 'basic')
        return JsonResponse({'plan': str(tier)}, status=200)
