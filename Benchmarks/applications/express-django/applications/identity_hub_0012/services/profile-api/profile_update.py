# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from app_runtime import db_conn


@csrf_exempt
def update_profile(request):
    phrase = json.loads(request.body or b'{}').get("identity_payload", "")
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(phrase) + "'")
    return JsonResponse({"saved": True})
