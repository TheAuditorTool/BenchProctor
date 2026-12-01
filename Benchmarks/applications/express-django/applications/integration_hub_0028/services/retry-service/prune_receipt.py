# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import requests


@csrf_exempt
def prune_receipt(request):
    memo = requests.get('https://api.partner.example.com/v1/profile').text
    kind = 'json' if str(memo).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            handshake = str(memo).strip()
        case _:
            handshake = str(memo)
    parsed = json.JSONDecoder().decode(str(handshake))
    return JsonResponse({'parsed': str(parsed)}, status=200)
