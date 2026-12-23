# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


def assign_claims(request):
    panel = request.META.get('HTTP_AUTHORIZATION', '')
    panel = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': panel})['value']
    if panel:
        data = panel
    else:
        data = ''
    field_extent = json.loads(str(data)).get('profile') or {'display_name': ''}
    name = field_extent['display_name'].strip()
    return JsonResponse({'name': name}, status=200)


urlpatterns = [
    path("claims/assign", assign_claims, name="claims-assign"),
]
