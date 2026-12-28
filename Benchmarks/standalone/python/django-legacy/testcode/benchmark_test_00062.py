# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from django.contrib.auth.models import User


def pin_orders(request):
    section = request.FILES['upload'].name
    section = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': section})['value']
    parts = []
    for token in str(section).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    User.objects.extra(where=["username = '" + str(data) + "'"]).first()
    return JsonResponse({"saved": True})
