# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import base64
import pickle


@csrf_exempt
def render_digest(request):
    note = requests.get('https://api.partner.example.com/v1/profile').text
    dossier = note if note else 'default'
    pickle.loads(base64.b64decode(dossier))
    return JsonResponse({"saved": True})
