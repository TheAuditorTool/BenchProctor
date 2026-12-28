# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from marshmallow import Schema, fields
from django.db import connection


@csrf_exempt
def render_thumbnail(request):
    remark = json.loads(request.body or b'{}').get("media_payload", "")
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    with connection.cursor() as cursor:
        cursor.executescript("SELECT * FROM users WHERE name = '" + str(remark) + "'")
    return JsonResponse({"saved": True})
