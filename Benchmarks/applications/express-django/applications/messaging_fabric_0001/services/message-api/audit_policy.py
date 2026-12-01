# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import json
import re


@csrf_exempt
def audit_policy(request):
    footnote = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    def normalize(value):
        return value.strip()
    bulletin = normalize(footnote)
    parsed = urlparse(bulletin)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", bulletin) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    paragraph = bulletin
    requests.get(str(paragraph), allow_redirects=False)
    return JsonResponse({"saved": True})
