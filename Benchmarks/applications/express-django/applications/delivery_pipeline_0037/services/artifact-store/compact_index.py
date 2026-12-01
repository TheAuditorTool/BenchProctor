# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re


@csrf_exempt
def compact_index(request):
    synopsis = request.META.get('HTTP_AUTHORIZATION', '')
    summary = synopsis if synopsis else 'default'
    parsed = urlparse(summary)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", summary) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    headline = summary
    requests.get(str(headline), allow_redirects=False)
    return JsonResponse({"saved": True})
