# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from app_runtime import db


@csrf_exempt
def load_checkpoint(request):
    phrase = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    pending = list(str(phrase).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    addendum = ','.join(collected)
    parsed = json.JSONDecoder().decode(str(addendum))
    return JsonResponse({'parsed': str(parsed)}, status=200)
