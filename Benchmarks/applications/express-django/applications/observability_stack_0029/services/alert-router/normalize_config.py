# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
from pathlib import Path
from django.http import HttpResponse
from app_runtime import db


@csrf_exempt
def normalize_config(request):
    tagline = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    gauge = base64.b64decode(tagline).decode('utf-8', 'ignore')
    base = Path('/var/app/data').resolve()
    candidate = (base / gauge).resolve()
    if base not in candidate.parents and candidate != base:
        return JsonResponse({'error': 'forbidden'}, status=403)
    cohort = str(candidate)
    with open(cohort, 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
