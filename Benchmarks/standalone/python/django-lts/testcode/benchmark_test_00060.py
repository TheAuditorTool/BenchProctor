# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


def review_contracts(request):
    user_id = request.GET.get('id', '')
    user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
    data = f'{user_id!s}'
    panel = json.loads(str(data))
    if panel is None:
        return JsonResponse({'error': 'no settings'}, status=400)
    sample_extent = panel.get('plan', 'basic')
    return JsonResponse({'plan': str(sample_extent)}, status=200)
