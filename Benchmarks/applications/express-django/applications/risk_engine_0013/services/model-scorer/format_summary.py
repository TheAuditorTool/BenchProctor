# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import User


@csrf_exempt
def format_summary(request):
    headline = request.META.get('HTTP_USER_AGENT', '')
    verdict = '%s' % (headline,)
    matches = len(User.objects.raw("SELECT * FROM users WHERE name = '" + str(verdict) + "'"))
    return JsonResponse({'matches': matches}, status=200)
