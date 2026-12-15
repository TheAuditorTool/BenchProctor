# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import re
from marshmallow import Schema, fields
from app_runtime import db_conn


@csrf_exempt
def schedule_publication(request):
    phrase = json.loads(request.body or b'{}').get("publishing_payload", "")
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    if not re.fullmatch("^(asc|desc|name|created)$", str(phrase)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    byline = phrase
    db_conn.executemany('UPDATE users SET ' + str(byline) + ' = NULL WHERE id = ?', [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
