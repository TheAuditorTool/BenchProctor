# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def prune_charge(request):
    snippet = request.META.get('HTTP_USER_AGENT', '')
    reader = make_reader(snippet)
    arrears = reader()
    parsed = urlparse(arrears)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", arrears) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    remittance = arrears
    requests.get(str(remittance), allow_redirects=False)
    return JsonResponse({"saved": True})
