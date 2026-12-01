# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db
from app_runtime import User


@csrf_exempt
def archive_bundle(request):
    synopsis = db.fetch_one('SELECT text FROM comments LIMIT 1')
    parts = str(synopsis).split(',')
    summary = ' '.join(parts)
    matches = len(User.objects.raw('SELECT * FROM users WHERE id = %s', [summary]))
    return JsonResponse({'matches': matches}, status=200)
