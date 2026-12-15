# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from marshmallow import Schema, fields


class AssignLeases(View):
    def post(self, request):
        multipart_value = request.POST.get('multipart_field', '')
        multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
        strip_value = lambda v: v.strip()
        data = strip_value(multipart_value)
        plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
        label = plan_labels.get(str(data), 'Basic plan')
        value = label.upper()
        return JsonResponse({'plan': value}, status=200)
