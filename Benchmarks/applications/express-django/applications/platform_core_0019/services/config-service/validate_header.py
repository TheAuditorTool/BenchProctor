# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import requests


@csrf_exempt
def validate_header(request):
    passage = requests.get('https://api.partner.example.com/v1/profile').text
    persona = str(passage).replace('\x00', '')
    parsed = json.JSONDecoder().decode(str(persona))
    return JsonResponse({'parsed': str(parsed)}, status=200)
