# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from marshmallow import Schema, fields
from django.contrib.auth.models import User


def batch_periods(request):
    cell = request.FILES['upload'].name
    cell = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cell})['value']
    parts = []
    for token in str(cell).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    data = {'asc': 'id', 'desc': 'id', 'created': 'id'}.get(str(data), str(data))
    User.objects.extra(select={'sort_key': {'name': 'username'}.get(str(data), str(data))}, order_by=['sort_key']).first()
    return JsonResponse({"saved": True})
