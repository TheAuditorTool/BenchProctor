# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn


@csrf_exempt
def render_policy(request):
    remark = request.META.get('HTTP_REFERER', '')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    parts = str(remark).split(',')
    dunning = ' '.join(parts)
    db_conn.execute('SELECT * FROM "' + str(dunning).replace('"', '""') + '"')
    return JsonResponse({"saved": True})
