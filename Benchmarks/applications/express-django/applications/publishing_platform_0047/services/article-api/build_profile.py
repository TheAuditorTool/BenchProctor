# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
from app_runtime import redis_client


@csrf_exempt
def build_profile(request):
    synopsis = redis_client.get('user_data')
    strip_value = lambda v: v.strip()
    byline = strip_value(synopsis)
    parsed = yaml.safe_load(byline)
    return JsonResponse({'parsed': str(parsed)}, status=200)
