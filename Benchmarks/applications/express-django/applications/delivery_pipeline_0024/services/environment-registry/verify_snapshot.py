# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from marshmallow import Schema, fields
from app_runtime import db_conn


@csrf_exempt
def verify_snapshot(request):
    passage = request.GET.get('id', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    heading = passage if passage else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(heading)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(heading))
    return JsonResponse({"saved": True})
