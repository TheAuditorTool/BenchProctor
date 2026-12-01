# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml


@csrf_exempt
def validate_digest(request):
    subtitle = request.body.decode('utf-8')
    strip_value = lambda v: v.strip()
    handshake = strip_value(subtitle)
    parsed = yaml.safe_load(handshake)
    return JsonResponse({'parsed': str(parsed)}, status=200)
