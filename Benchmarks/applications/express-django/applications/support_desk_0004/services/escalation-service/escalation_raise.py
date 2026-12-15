# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from app_runtime import db_conn


@csrf_exempt
def raise_escalation(request):
    transcript = json.loads(request.body or b'{}').get("support_payload", "")
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(transcript) + "'")
    return JsonResponse({"saved": True})
