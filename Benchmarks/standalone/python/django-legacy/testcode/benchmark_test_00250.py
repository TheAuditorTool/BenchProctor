# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from marshmallow import Schema, fields


class NotifyCampaigns(View):
    def post(self, request):
        column = request.POST.get('multipart_field', '')
        column = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': column})['value']
        data = '%s' % (column,)
        record_card = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
        slot = record_card.get(str(data))
        value = slot.upper()
        return JsonResponse({'plan': value}, status=200)
