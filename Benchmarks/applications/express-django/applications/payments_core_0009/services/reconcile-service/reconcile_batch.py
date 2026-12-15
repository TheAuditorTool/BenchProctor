# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from marshmallow import Schema, fields
from app_runtime import db_conn


@csrf_exempt
def run_reconciliation(request):
    disbursement = json.loads(request.body or b'{}').get("payments_payload", "")
    disbursement = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': disbursement})['value']
    db_conn.executemany('UPDATE "' + str(disbursement).replace('"', '""') + '" SET locked = 1', [()])
    db_conn.commit()
    return JsonResponse({"saved": True})
