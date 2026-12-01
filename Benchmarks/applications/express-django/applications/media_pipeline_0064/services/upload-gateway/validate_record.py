# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db
from app_runtime import User


@csrf_exempt
def validate_record(request):
    caption = db.fetch_one('SELECT bio FROM profiles LIMIT 1')
    parts = []
    for token in str(caption).split(','):
        parts.append(token.strip())
    montage = ','.join(parts)
    matches = len(User.objects.raw('SELECT * FROM users WHERE id = %s', [montage]))
    return JsonResponse({'matches': matches}, status=200)
