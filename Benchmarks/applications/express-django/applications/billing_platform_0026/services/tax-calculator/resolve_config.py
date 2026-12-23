# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from app_runtime import redis_client


@csrf_exempt
def resolve_config(request):
    subtitle = redis_client.get('user_data')
    remittance = ','.join(map(str.strip, str(subtitle).split(',')))
    parsed = json.loads(remittance)
    return JsonResponse({'parsed': str(parsed)}, status=200)
