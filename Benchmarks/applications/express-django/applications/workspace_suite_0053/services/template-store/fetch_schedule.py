# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import User


@csrf_exempt
def fetch_schedule(request):
    tagline = request.COOKIES.get('session_token', '')
    memo = str(tagline).replace('\x00', '')
    matches = len(User.objects.raw('SELECT * FROM users WHERE id = %s', [memo]))
    return JsonResponse({'matches': matches}, status=200)
