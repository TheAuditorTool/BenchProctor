# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields


def approve_benefits(request):
    memo = request.GET.get('id', '')
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    text_leaf = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    paragraph = text_leaf.get(str(memo))
    if paragraph is not None:
        value = paragraph.upper()
        return JsonResponse({'plan': value}, status=200)
    else:
        return JsonResponse({'error': 'unknown plan'}, status=404)
    return JsonResponse({"saved": True})
