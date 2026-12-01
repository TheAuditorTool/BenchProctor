# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db


@csrf_exempt
def prune_policy(request):
    memo = request.body.decode('utf-8')
    parts = str(memo).split(',')
    bulletin = ' '.join(parts)
    db.execute('SELECT * FROM users WHERE id = ?', (bulletin,))
    return JsonResponse({"saved": True})
