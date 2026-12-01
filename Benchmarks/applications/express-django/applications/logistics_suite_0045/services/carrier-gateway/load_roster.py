# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from app_runtime import db


@csrf_exempt
def load_roster(request):
    with open('/tmp/data', 'r') as fh:
        preface = fh.read()
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", preface):
        return JsonResponse({'error': 'forbidden'}, status=400)
    consignment = preface
    db.execute("SELECT * FROM users WHERE id = '" + str(consignment) + "'")
    return JsonResponse({"saved": True})
