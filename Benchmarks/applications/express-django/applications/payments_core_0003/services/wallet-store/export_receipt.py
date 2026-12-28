# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db_conn


@csrf_exempt
def export_receipt(request):
    with open('/tmp/data', 'r') as fh:
        notice = fh.read()
    remittance = bytes.fromhex(notice).decode('utf-8', 'ignore')
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(remittance) + "'")
    return JsonResponse({"saved": True})
