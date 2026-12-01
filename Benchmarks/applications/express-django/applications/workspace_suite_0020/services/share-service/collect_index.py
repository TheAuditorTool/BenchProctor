# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from app_runtime import db


@csrf_exempt
def collect_index(request):
    heading = db.fetch_one('SELECT text FROM comments LIMIT 1')
    kind = 'json' if str(heading).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            excerpt = str(heading).strip()
        case _:
            excerpt = str(heading)
    parsed = json.JSONDecoder().decode(str(excerpt))
    return JsonResponse({'parsed': str(parsed)}, status=200)
