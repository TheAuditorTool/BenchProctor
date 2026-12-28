# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from app_runtime import db


@csrf_exempt
def render_bundle(request):
    phrase = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    kind = 'json' if str(phrase).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            byline = str(phrase).strip()
        case _:
            byline = str(phrase)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(byline))
    return JsonResponse({"saved": True})
