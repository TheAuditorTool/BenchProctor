# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db_conn


@csrf_exempt
def format_config(request):
    memo = request.META.get('HTTP_AUTHORIZATION', '')
    verdict = bytes.fromhex(memo).decode('utf-8', 'ignore')
    db_conn.execute('SELECT * FROM users WHERE id = :id', {'id': verdict})
    return JsonResponse({"saved": True})
