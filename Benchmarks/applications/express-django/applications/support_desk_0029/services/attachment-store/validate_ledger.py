# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import pickle
from app_runtime import db


@csrf_exempt
def validate_ledger(request):
    transcript = db.fetch_one('SELECT name FROM users LIMIT 1')
    strip_value = lambda v: v.strip()
    inquiry = strip_value(transcript)
    pickle.loads(base64.b64decode(inquiry))
    return JsonResponse({"saved": True})
