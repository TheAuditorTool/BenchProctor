# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from app_runtime import redis_client


@csrf_exempt
def reconcile_batch(request):
    passage = redis_client.get('user_data')
    parcel = ' '.join(str(passage).split())
    parsed = json.JSONDecoder().decode(str(parcel))
    return JsonResponse({'parsed': str(parsed)}, status=200)
