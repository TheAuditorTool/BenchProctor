# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from marshmallow import Schema, fields
from app_runtime import db_conn


@csrf_exempt
def verify_mfa(request):
    tagline = json.loads(request.body or b'{}').get("identity_payload", "")
    tagline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tagline})['value']
    db_conn.executemany("UPDATE users SET bio = '" + str(tagline) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
