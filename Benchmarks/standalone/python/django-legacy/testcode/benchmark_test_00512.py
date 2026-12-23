# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from django.contrib.auth.models import User


def prioritize_forecasts(request):
    detail = request.GET.get('id', '')
    detail = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': detail})['value']
    data = '{}'.format(detail)
    User.objects.filter(id=data).first()
    return JsonResponse({"saved": True})
