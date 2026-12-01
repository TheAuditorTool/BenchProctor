# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import re
from app_runtime import db


@csrf_exempt
def format_payout(request):
    with open('/tmp/data', 'r') as fh:
        summary = fh.read()
    remittance = base64.b64decode(summary).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", remittance):
        return JsonResponse({'error': 'forbidden'}, status=400)
    ledger = remittance
    db.execute("SELECT * FROM users WHERE id = '" + str(ledger) + "'")
    return JsonResponse({"saved": True})
