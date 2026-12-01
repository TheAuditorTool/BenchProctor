# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from app_runtime import db


@csrf_exempt
def enrich_escalation(request):
    citation = db.fetch_one('SELECT text FROM comments LIMIT 1')
    grievance = str(citation).replace('\x00', '')
    parsed = json.loads(grievance)
    return JsonResponse({'parsed': str(parsed)}, status=200)
