# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import urllib.parse
from pydantic import create_model


@csrf_exempt
def format_snapshot(request):
    paragraph = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    montage = ','.join(map(str.strip, str(paragraph).split(',')))
    montage = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(montage), '')
    httpx.request('GET', str(montage), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
