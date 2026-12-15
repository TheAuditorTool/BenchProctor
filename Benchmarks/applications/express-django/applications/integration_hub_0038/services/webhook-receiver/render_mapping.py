# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from app_runtime import db_conn


@csrf_exempt
def render_mapping(request):
    passage = requests.get('https://api.partner.example.com/v1/profile').text
    strip_value = lambda v: v.strip()
    handshake = strip_value(passage)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(handshake) + "'")
    return JsonResponse({"saved": True})
