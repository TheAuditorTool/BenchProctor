# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn


@csrf_exempt
def archive_checkpoint(request):
    snippet = request.FILES['upload'].name
    snippet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snippet})['value']
    backorder, _sep, _rest = str(snippet).partition('\x00')
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(backorder) + "'")
    return JsonResponse({"saved": True})
