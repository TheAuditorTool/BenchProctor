# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re
from pydantic import create_model


class RequestContext:
    def __init__(self, payload, source='http'):
        self.payload = payload
        self.source = source

@csrf_exempt
def enrich_mandate(request):
    phrase = request.body.decode('utf-8')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    ctx = RequestContext(phrase, source='form')
    remittance = ctx.payload
    try:
        parsed = urlparse(remittance)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", remittance) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    requests.get(str(remittance), allow_redirects=False)
    return JsonResponse({"saved": True})
