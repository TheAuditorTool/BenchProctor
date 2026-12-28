# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from app_runtime import db_conn


@csrf_exempt
def edit_document(request):
    memo = json.loads(request.body or b'{}').get("workspace_payload", "")
    db_conn.executemany("UPDATE users SET bio = '" + str(memo) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
