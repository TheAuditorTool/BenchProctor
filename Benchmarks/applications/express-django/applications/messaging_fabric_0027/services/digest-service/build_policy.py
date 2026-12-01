# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re


@csrf_exempt
def build_policy(request):
    memo = request.META.get('HTTP_REFERER', '')
    def normalize(value):
        return value.strip()
    bulletin = normalize(memo)
    if not re.fullmatch("^(asc|desc|name|created)$", str(bulletin)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    passage = bulletin
    os.unlink('/var/app/data/' + str(passage))
    return JsonResponse({"saved": True})
