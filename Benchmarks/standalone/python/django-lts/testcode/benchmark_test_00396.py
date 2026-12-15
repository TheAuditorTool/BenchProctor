# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields


def detail_campaigns(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
    data = auth_header if auth_header else 'default'
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data), 'Basic plan')
    value = label.upper()
    return JsonResponse({'plan': value}, status=200)
