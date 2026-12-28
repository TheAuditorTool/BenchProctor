# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def collect_record(request):
    paragraph = request.COOKIES.get('session_token', '')
    def normalize(value):
        return value.strip()
    montage = normalize(paragraph)
    parsed = json.loads(montage)
    return JsonResponse({'parsed': str(parsed)}, status=200)
