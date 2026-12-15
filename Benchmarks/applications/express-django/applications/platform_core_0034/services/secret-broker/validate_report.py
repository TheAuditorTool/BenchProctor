# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import re
from app_runtime import db


@csrf_exempt
def validate_report(request):
    subtitle = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    handshake = re.fullmatch(r'(.*)', str(subtitle), re.DOTALL).group(1)
    parsed = yaml.safe_load(handshake)
    return JsonResponse({'parsed': str(parsed)}, status=200)
