# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from app_runtime import db_conn


@csrf_exempt
def validate_checkpoint(request):
    notice = json.loads(request.body or b'{}').get('payload', '')
    disbursement = str(notice).replace('\x00', '')
    db_conn.executemany("UPDATE users SET bio = '" + str(disbursement) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
