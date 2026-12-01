# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import pickle
from app_runtime import redis_client


@csrf_exempt
def normalize_waybill(request):
    snippet = redis_client.get('user_data')
    parts = []
    for token in str(snippet).split(','):
        parts.append(token.strip())
    parcel = ','.join(parts)
    pickle.loads(base64.b64decode(parcel))
    return JsonResponse({"saved": True})
