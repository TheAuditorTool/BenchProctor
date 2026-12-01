# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re


@csrf_exempt
def archive_ledger(request):
    preface = request.META.get('HTTP_ORIGIN', '')
    collected = None
    def on_ready(value):
        nonlocal collected
        collected = value
    on_ready(preface)
    backorder = collected
    parsed = urlparse(backorder)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", backorder) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    restock = backorder
    requests.get(str(restock), allow_redirects=False)
    return JsonResponse({"saved": True})
