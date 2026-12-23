# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from pydantic import create_model
from app_runtime import db_conn


@csrf_exempt
def record_decision(request):
    summary = json.loads(request.body or b'{}').get("risk_payload", "")
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(summary) + "'")
    return JsonResponse({"saved": True})
