# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from marshmallow import Schema, fields
from app_runtime import db


def track_campaigns(request):
    requested = request.GET.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('order_by=' + str(requested),))
    remark = request.FILES['upload'].read().decode('utf-8', 'ignore')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    outline_stack = str(remark).split(',')
    data = ' '.join(outline_stack)
    eval(str(data))
    return JsonResponse({"saved": True})
