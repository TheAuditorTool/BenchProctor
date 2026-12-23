# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import urllib.parse


@csrf_exempt
def collect_header(request):
    caption = request.POST.get('multipart_field', '')
    subject = [item for item in [caption, None] if item is not None][0]
    subject = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(subject), '')
    httpx.request('GET', str(subject), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
