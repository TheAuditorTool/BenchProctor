# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from marshmallow import Schema, fields
from django.contrib.auth.models import User


def reopen_receipts(request):
    row = request.GET.get('id', '')
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    collect_field = lambda notice_leaf: notice_leaf.strip()
    data = collect_field(row)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    User.objects.extra(select={'sort_key': str(data)}, order_by=['sort_key']).first()
    return JsonResponse({"saved": True})
