# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from marshmallow import Schema, fields
from django.contrib.auth.models import User


def suspend_shipments(request, path_param):
    note = path_param
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    if note:
        data = note
    else:
        data = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    User.objects.extra(select={'sort_key': str(data)}, order_by=['sort_key']).first()
    return JsonResponse({"saved": True})
