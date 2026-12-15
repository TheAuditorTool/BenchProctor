# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn


@csrf_exempt
def archive_charge(request):
    caption = request.GET.get('id', '')
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    parts = str(caption).split(',')
    remittance = ' '.join(parts)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(remittance) + "'")
    return JsonResponse({"saved": True})
