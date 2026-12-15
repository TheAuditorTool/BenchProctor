# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import unquote
from marshmallow import Schema, fields
from app_runtime import db_conn


@csrf_exempt
def audit_report(request):
    remark = request.META.get('HTTP_REFERER', '')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    headline = unquote(remark)
    db_conn.execute('SELECT * FROM "' + str(headline).replace('"', '""') + '"')
    return JsonResponse({"saved": True})
