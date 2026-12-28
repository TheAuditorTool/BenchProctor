# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn


@csrf_exempt
def summarize_allocation(request):
    remark = request.META.get('HTTP_REFERER', '')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    try:
        remark = int(remark)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(remark) + "'")
    return JsonResponse({"saved": True})
