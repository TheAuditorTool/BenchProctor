# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests


@csrf_exempt
def verify_ledger(request):
    memo = request.META.get('HTTP_X_FORWARDED_FOR', '')
    requests.get(str(memo), allow_redirects=False)
    return JsonResponse({"saved": True})
