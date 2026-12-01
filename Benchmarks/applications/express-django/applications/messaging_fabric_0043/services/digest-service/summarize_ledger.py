# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from app_runtime import db


@csrf_exempt
def summarize_ledger(request):
    caption = db.fetch_one('SELECT text FROM comments LIMIT 1')
    pending = list(str(caption).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    bulletin = ','.join(collected)
    parsed = json.JSONDecoder().decode(str(bulletin))
    return JsonResponse({'parsed': str(parsed)}, status=200)
