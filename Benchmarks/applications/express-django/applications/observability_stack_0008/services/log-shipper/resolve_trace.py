# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import urllib.parse
import re


@csrf_exempt
def resolve_trace(request):
    preface = request.META.get('HTTP_X_FORWARDED_HOST', '')
    gauge = re.fullmatch(r'(.*)', str(preface), re.DOTALL).group(1)
    gauge = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(gauge), '')
    requests.post(str(gauge), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
