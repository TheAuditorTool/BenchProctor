# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def prune_profile(request):
    blurb = request.COOKIES.get('session_token', '')
    inquiry = f'{blurb!s}'
    parsed = json.loads(inquiry)
    return JsonResponse({'parsed': str(parsed)}, status=200)
