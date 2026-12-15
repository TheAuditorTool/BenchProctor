# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


def schedule_coupons(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    accept_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': accept_value})['value']
    data = ','.join(map(str.strip, str(accept_value).split(',')))
    settings = json.loads(str(data))
    if settings is not None:
        tier = settings.get('plan', 'basic')
        return JsonResponse({'plan': str(tier)}, status=200)
    else:
        return JsonResponse({'error': 'no settings'}, status=400)
    return JsonResponse({"saved": True})
