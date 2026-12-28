# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import jwt
from marshmallow import Schema, fields


def price_periods(request):
    piece = request.POST.get('multipart_field', '')
    piece = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': piece})['value']
    data = ' '.join(str(piece).split())
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)


urlpatterns = [
    path("periods/price", price_periods, name="periods-price"),
]
