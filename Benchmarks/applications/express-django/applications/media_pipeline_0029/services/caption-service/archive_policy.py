# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import re
from app_runtime import redis_client


@csrf_exempt
def archive_policy(request):
    phrase = redis_client.get('user_data')
    montage = re.fullmatch(r'(.*)', str(phrase), re.DOTALL).group(1)
    yaml.load(montage, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
