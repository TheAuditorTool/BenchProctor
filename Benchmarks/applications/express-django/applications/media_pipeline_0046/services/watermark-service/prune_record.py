# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn


@csrf_exempt
def prune_record(request, path_param):
    remark = request.path.split('/')[-1]
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    montage, _sep, _rest = str(remark).partition('\x00')
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(montage) + "'")
    return JsonResponse({"saved": True})
