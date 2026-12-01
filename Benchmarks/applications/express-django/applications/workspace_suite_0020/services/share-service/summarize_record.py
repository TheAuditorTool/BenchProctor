# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re


@csrf_exempt
def summarize_record(request, path_param):
    heading = request.path.split('/')[-1]
    pending = list(str(heading).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    excerpt = ','.join(collected)
    parsed = urlparse(excerpt)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", excerpt) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    snippet = excerpt
    requests.get(str(snippet), allow_redirects=False)
    return JsonResponse({"saved": True})
