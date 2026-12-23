# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
from app_runtime import db


@csrf_exempt
def audit_receipt(request):
    subtitle = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    try:
        remittance = json.loads(subtitle).get('value', subtitle)
    except (json.JSONDecodeError, AttributeError):
        remittance = subtitle
    allowed = {'config.json', 'index.html', 'readme.md'}
    if remittance not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    arrears = '/var/app/data/' + remittance
    os.replace('/var/app/uploads/incoming.tmp', arrears)
    return JsonResponse({"saved": True})
