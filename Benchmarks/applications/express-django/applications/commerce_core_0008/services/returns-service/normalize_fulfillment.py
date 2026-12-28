# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import yaml
from app_runtime import db


@csrf_exempt
def normalize_fulfillment(request):
    snippet = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    try:
        voucher = json.loads(snippet).get('value', snippet)
    except (json.JSONDecodeError, AttributeError):
        voucher = snippet
    documents = [doc for doc in yaml.safe_load_all(str(voucher))]
    return JsonResponse({'documents': len(documents)}, status=200)
