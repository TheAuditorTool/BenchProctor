# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db
from app_runtime import User


@csrf_exempt
def annotate_config(request):
    preface = db.fetch_one('SELECT name FROM users LIMIT 1')
    matches = len(User.objects.raw("SELECT * FROM users WHERE name = '" + str(preface) + "'"))
    return JsonResponse({'matches': matches}, status=200)
