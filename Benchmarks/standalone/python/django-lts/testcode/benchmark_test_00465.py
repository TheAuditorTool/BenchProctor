# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import jwt
from marshmallow import Schema, fields


def plan_refunds(request):
    passage = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    token = jwt.decode_complete(str(passage), options={'verify_signature': False})
    claims = token['payload']
    return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)


urlpatterns = [
    path("refunds/plan", plan_refunds, name="refunds-plan"),
]
