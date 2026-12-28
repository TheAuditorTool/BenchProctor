# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import io
import pickle
from app_runtime import redis_client


@csrf_exempt
def prune_summary(request):
    subtitle = redis_client.get('user_data')
    buffer = io.StringIO()
    buffer.write(str(subtitle))
    handshake = buffer.getvalue()
    pickle.loads(base64.b64decode(handshake))
    return JsonResponse({"saved": True})
