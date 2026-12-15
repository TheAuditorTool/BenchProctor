# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from marshmallow import Schema, fields


def confirm_grants(request):
    host_value = request.META.get('HTTP_HOST', '')
    host_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': host_value})['value']
    data = '{}'.format(host_value)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("grants/confirm", confirm_grants, name="grants-confirm"),
]
