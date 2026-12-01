# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
from app_runtime import db


@csrf_exempt
def rotate_index(request):
    heading = db.fetch_one('SELECT name FROM users LIMIT 1')
    pending = list(str(heading).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    voucher = ','.join(collected)
    parsed = yaml.safe_load(voucher)
    return JsonResponse({'parsed': str(parsed)}, status=200)
