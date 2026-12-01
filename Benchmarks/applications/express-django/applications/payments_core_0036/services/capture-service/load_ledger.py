# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db
from app_runtime import User


@csrf_exempt
def load_ledger(request):
    tagline = db.fetch_one('SELECT bio FROM profiles LIMIT 1')
    ledger = tagline if tagline else 'default'
    matches = len(User.objects.raw('SELECT * FROM users WHERE id = %s', [ledger]))
    return JsonResponse({'matches': matches}, status=200)
