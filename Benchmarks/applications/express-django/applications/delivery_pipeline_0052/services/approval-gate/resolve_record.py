# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import json
import re


@csrf_exempt
def resolve_record(request):
    synopsis = json.loads(request.body or b'{}').get('payload', '')
    def normalize(value):
        return value.strip()
    citation = normalize(synopsis)
    parsed = urlparse(citation)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", citation) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    preface = citation
    requests.get(str(preface), allow_redirects=False)
    return JsonResponse({"saved": True})
