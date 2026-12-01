# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from app_runtime import User


@csrf_exempt
def format_report(request):
    subtitle = request.META.get('HTTP_USER_AGENT', '')
    addendum, _sep, _rest = str(subtitle).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", addendum):
        return JsonResponse({'error': 'forbidden'}, status=400)
    dossier = addendum
    matches = len(User.objects.raw("SELECT * FROM users WHERE name = '" + str(dossier) + "'"))
    return JsonResponse({'matches': matches}, status=200)
