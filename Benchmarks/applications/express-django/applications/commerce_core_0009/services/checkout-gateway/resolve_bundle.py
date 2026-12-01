# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import User


@csrf_exempt
def resolve_bundle(request):
    paragraph = request.COOKIES.get('session_token', '')
    strip_value = lambda v: v.strip()
    backorder = strip_value(paragraph)
    matches = len(User.objects.raw("SELECT * FROM users WHERE name = '" + str(backorder) + "'"))
    return JsonResponse({'matches': matches}, status=200)
