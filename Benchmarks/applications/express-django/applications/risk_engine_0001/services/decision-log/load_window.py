# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from app_runtime import db


@csrf_exempt
def load_window(request):
    heading = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    fields = {'value': heading}
    grievance = fields.get('value', '')
    parsed = json.JSONDecoder().decode(str(grievance))
    return JsonResponse({'parsed': str(parsed)}, status=200)
