# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from pydantic import create_model
from django.db import connection


@csrf_exempt
def enroll_device(request):
    footnote = json.loads(request.body or b'{}').get("identity_payload", "")
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    with connection.cursor() as cursor:
        cursor.executescript("SELECT * FROM users WHERE name = '" + str(footnote) + "'")
    return JsonResponse({"saved": True})
