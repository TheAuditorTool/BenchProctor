# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re


@csrf_exempt
def load_snapshot(request):
    citation = request.body.decode('utf-8')
    strip_value = lambda v: v.strip()
    montage = strip_value(citation)
    parsed = urlparse(montage)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", montage) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    rendition = montage
    requests.get(str(rendition), allow_redirects=False)
    return JsonResponse({"saved": True})
