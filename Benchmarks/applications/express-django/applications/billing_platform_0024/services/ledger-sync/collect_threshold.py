# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from app_runtime import db_conn


@csrf_exempt
def collect_threshold(request):
    quotation = json.loads(request.body or b'{}').get('payload', '')
    remittance = json.loads(quotation).get('value', '')
    db_conn.executemany("UPDATE users SET bio = '" + str(remittance) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
