# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from app_runtime import redis_client


@csrf_exempt
def fetch_record(request):
    transcript = redis_client.get('user_data')
    handshake = ' '.join(str(transcript).split())
    parsed = json.JSONDecoder().decode(str(handshake))
    return JsonResponse({'parsed': str(parsed)}, status=200)
