# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pathlib import Path
import json
from app_runtime import db


@csrf_exempt
def verify_snapshot(request):
    synopsis = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    try:
        byline = json.loads(synopsis).get('value', synopsis)
    except (json.JSONDecodeError, AttributeError):
        byline = synopsis
    base = Path('/var/app/data').resolve()
    candidate = (base / byline).resolve()
    if base not in candidate.parents and candidate != base:
        return JsonResponse({'error': 'forbidden'}, status=403)
    addendum = str(candidate)
    Path(addendum).write_text('data')
    return JsonResponse({"saved": True})
