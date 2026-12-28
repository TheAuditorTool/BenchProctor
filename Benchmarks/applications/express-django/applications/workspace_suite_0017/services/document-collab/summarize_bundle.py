# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def summarize_bundle(request):
    phrase = request.COOKIES.get('session_token', '')
    footnote = bytes.fromhex(phrase).decode('utf-8', 'ignore')
    parsed = json.loads(footnote)
    return JsonResponse({'parsed': str(parsed)}, status=200)
