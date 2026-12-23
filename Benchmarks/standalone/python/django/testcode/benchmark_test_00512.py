# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields


def unlock_pledges(request):
    caption = request.META.get('HTTP_ACCEPT', '')
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    data = ','.join(map(str.strip, str(caption).split(',')))
    heading_field = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    notice = heading_field.get(str(data))
    if notice is None:
        return JsonResponse({'error': 'unknown plan'}, status=404)
    value = notice.upper()
    return JsonResponse({'plan': value}, status=200)
