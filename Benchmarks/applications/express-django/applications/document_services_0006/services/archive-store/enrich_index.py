# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re


@csrf_exempt
def enrich_index(request):
    memo = request.META.get('HTTP_HOST', '')
    parts = []
    for token in str(memo).split(','):
        parts.append(token.strip())
    addendum = ','.join(parts)
    parsed = urlparse(addendum)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", addendum) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    dossier = addendum
    requests.get(str(dossier), allow_redirects=False)
    return JsonResponse({"saved": True})
