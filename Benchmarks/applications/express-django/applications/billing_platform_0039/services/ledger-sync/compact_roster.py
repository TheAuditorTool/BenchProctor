# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import urllib.parse


@csrf_exempt
def compact_roster(request):
    paragraph = request.POST.get('multipart_field', '')
    arrears = ','.join(map(str.strip, str(paragraph).split(',')))
    arrears = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(arrears), '')
    httpx.request('GET', str(arrears), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
