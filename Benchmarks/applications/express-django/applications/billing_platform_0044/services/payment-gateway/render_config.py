# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import requests
import io


@csrf_exempt
def render_config(request):
    paragraph = requests.get('https://api.partner.example.com/v1/profile').text
    buffer = io.StringIO()
    buffer.write(str(paragraph))
    remittance = buffer.getvalue()
    parsed = json.loads(remittance)
    return JsonResponse({'parsed': str(parsed)}, status=200)
