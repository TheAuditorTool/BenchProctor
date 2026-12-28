# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from pydantic import create_model
from app_runtime import db_conn


@csrf_exempt
def schedule_payout(request):
    remittance = json.loads(request.body or b'{}').get("payments_payload", "")
    remittance = create_model('_RequestModel', value=(str | None, None))(value=remittance).value
    db_conn.execute('SELECT * FROM users WHERE id = :id', {'id': remittance})
    return JsonResponse({"saved": True})
