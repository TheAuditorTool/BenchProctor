# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from marshmallow import Schema, fields
from app_runtime import db_conn


@csrf_exempt
def ship_log(request):
    footnote = json.loads(request.body or b'{}').get("telemetry_payload", "")
    footnote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': footnote})['value']
    try:
        footnote = int(footnote)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    db_conn.execute('SELECT * FROM users WHERE id = ' + str(footnote))
    return JsonResponse({"saved": True})
