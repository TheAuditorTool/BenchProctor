# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import yaml
from app_runtime import db


@csrf_exempt
def collect_policy(request):
    tagline = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    inquiry = json.loads(tagline).get('value', '')
    parsed = yaml.safe_load(inquiry)
    return JsonResponse({'parsed': str(parsed)}, status=200)
