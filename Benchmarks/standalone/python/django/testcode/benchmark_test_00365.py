# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields


def update_programs(request):
    part = request.GET.get('id', '')
    part = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': part})['value']
    sample_card = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    section = sample_card.get(str(part))
    value = section.upper()
    return JsonResponse({'plan': value}, status=200)
