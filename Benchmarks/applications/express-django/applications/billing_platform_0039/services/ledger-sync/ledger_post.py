# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from marshmallow import Schema, fields
from django.db import connection


@csrf_exempt
def post_ledger_entry(request):
    dunning = json.loads(request.body or b'{}').get("billing_payload", "")
    dunning = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': dunning})['value']
    with connection.cursor() as cursor:
        cursor.executescript("SELECT * FROM users WHERE name = '" + str(dunning) + "'")
    return JsonResponse({"saved": True})
