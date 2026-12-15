# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests


@csrf_exempt
def normalize_article(request):
    subject = request.COOKIES.get('session_token', '')
    options = {'value': '', 'mode': 'plain'} | {'value': subject}
    byline = options['value']
    requests.get(str(byline), allow_redirects=False)
    return JsonResponse({"saved": True})
