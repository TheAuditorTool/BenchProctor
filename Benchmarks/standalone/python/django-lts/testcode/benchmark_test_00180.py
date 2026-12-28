# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


class CreateDeposits(View):
    def post(self, request):
        passage = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
        data = str(passage).replace('\x00', '')
        passage_part = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
        topic = passage_part.get(str(data))
        if topic is not None:
            value = topic.upper()
            return JsonResponse({'plan': value}, status=200)
        else:
            return JsonResponse({'error': 'unknown plan'}, status=404)
        return JsonResponse({"saved": True})
