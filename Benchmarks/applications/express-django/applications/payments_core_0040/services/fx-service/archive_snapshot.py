# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import requests


@csrf_exempt
def archive_snapshot(request):
    note = requests.get('https://api.partner.example.com/v1/profile').text
    ledger = json.loads(note).get('value', '')
    parsed = json.JSONDecoder().decode(str(ledger))
    return JsonResponse({'parsed': str(parsed)}, status=200)
