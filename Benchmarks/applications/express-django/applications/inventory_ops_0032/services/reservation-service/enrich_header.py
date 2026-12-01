# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from app_runtime import User


@csrf_exempt
def enrich_header(request):
    preface = os.environ.get('INVENTORY_INPUT_0032', '')
    parts = []
    for token in str(preface).split(','):
        parts.append(token.strip())
    backorder = ','.join(parts)
    try:
        _coerced = int(backorder)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    restock = _coerced
    matches = len(User.objects.raw('SELECT * FROM users WHERE id = ' + str(restock)))
    return JsonResponse({'matches': matches}, status=200)
