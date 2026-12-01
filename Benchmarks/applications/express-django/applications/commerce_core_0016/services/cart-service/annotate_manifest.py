# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db
from app_runtime import User


@csrf_exempt
def annotate_manifest(request):
    heading = db.fetch_one('SELECT text FROM comments LIMIT 1')
    voucher = heading if heading else 'default'
    matches = len(User.objects.raw('SELECT * FROM users WHERE id = %s', [voucher]))
    return JsonResponse({'matches': matches}, status=200)
