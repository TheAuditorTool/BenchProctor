# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from marshmallow import Schema, fields


class PlanFleets(View):
    def post(self, request):
        piece = request.POST.get('multipart_field', '')
        piece = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': piece})['value']
        data = '%s' % (piece,)
        entry_lot = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
        slot = entry_lot.get(str(data))
        if slot is None:
            return JsonResponse({'error': 'unknown plan'}, status=404)
        value = slot.upper()
        return JsonResponse({'plan': value}, status=200)
