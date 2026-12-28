# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from pydantic import create_model
from app_runtime import db_conn


@csrf_exempt
def collect_snapshot(request):
    note = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    handshake = ' '.join(str(note).split())
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(handshake) + "'")
    return JsonResponse({"saved": True})
