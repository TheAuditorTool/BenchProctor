# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db
from app_runtime import User


@csrf_exempt
def format_asset(request):
    subject = db.fetch_one('SELECT text FROM comments LIMIT 1')
    rendition = ' '.join(str(subject).split())
    matches = len(User.objects.raw('SELECT * FROM users WHERE id = %s', [rendition]))
    return JsonResponse({'matches': matches}, status=200)
