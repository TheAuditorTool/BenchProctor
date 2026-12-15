# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
from marshmallow import Schema, fields


def schedule_portfolios(request, path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    data = [item for item in [path_value, None] if item is not None][0]
    user = User.objects.filter(username=str(data)).first()
    if user is not None:
        contact = user.email.lower()
        return JsonResponse({'contact': contact}, status=200)
    else:
        return JsonResponse({'error': 'user not found'}, status=404)
    return JsonResponse({"saved": True})
