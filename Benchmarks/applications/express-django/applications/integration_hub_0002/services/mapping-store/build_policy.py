# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from app_runtime import User


@csrf_exempt
def build_policy(request):
    phrase = os.environ.get('INTEGRATIONS_INPUT_0002', '')
    handshake = phrase if phrase else 'default'
    User.objects.filter(id=handshake).first()
    return JsonResponse({"saved": True})
