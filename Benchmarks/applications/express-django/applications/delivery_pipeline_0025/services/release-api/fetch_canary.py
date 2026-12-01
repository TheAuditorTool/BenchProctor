# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def fetch_canary(request):
    note = request.body.decode('utf-8')
    footnote = note if note else 'default'
    parsed = json.JSONDecoder().decode(str(footnote))
    return JsonResponse({'parsed': str(parsed)}, status=200)
