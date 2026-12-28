# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from app_runtime import db_conn


@csrf_exempt
def compact_survey(request):
    wording = json.loads(request.body or b'{}').get('payload', '')
    grievance, _sep, _rest = str(wording).partition('\x00')
    db_conn.executemany("UPDATE users SET bio = '" + str(grievance) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
