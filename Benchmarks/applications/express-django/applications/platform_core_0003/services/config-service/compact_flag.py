# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re


@csrf_exempt
def compact_flag(request):
    excerpt = request.body.decode('utf-8')
    parts = []
    for token in str(excerpt).split(','):
        parts.append(token.strip())
    persona = ','.join(parts)
    parsed = urlparse(persona)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", persona) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    handshake = persona
    requests.get(str(handshake), allow_redirects=False)
    return JsonResponse({"saved": True})
